(() => {
    const FAVORITES_TRIGGER_SELECTOR = "#favorites-modal-button";
    if (!document.querySelector(FAVORITES_TRIGGER_SELECTOR)) return;

    const API_BASE_URL = "https://api.setupninjainfo.com.br";
    const SHARE_LIST_URL = "https://www.setupninja.com.br/lista-de-favoritos-compartilhada?favorites_list=";
    const PIX_DISCOUNT_MULTIPLIER = 0.85;
    const DB_NAME = "SetupNinjaDB";
    const STORE_NAME = "produtos_favoritos";
    const SYNC_META_KEY = "ninja_favorites_sync_meta";
    const CLOUD_SYNC_TTL_MS = 10 * 60 * 1000;
    const PRICE_CACHE_TTL_MS = 5 * 60 * 1000;
    const PAGE_SIZE = 10;
    const STYLE_ID = "ninja-favorites-modal-styles";
    const OVERLAY_ID = "ninja-favorites-modal-overlay";
    const CDN_PRODUCT_PREFIX = "https://cdn.dooca.store/174137/products/";

    let previousBodyOverflow = "";
    let currentItems = [];
    let visibleCount = PAGE_SIZE;
    let isLoadingMore = false;
    let isShareViewOpen = false;
    let lastTriggerEl = null;

    function trackClarityEvent(eventName) {
        const send = () => {
            if (typeof window.clarity === "function") {
                window.clarity("event", eventName);
                return true;
            }
            return false;
        };
        if (send()) return;
        let attempts = 0;
        const timer = setInterval(() => {
            attempts += 1;
            if (send() || attempts >= 20) {
                clearInterval(timer);
            }
        }, 500);
    }

    function escapeHtml(value = "") {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    function safeUrl(rawUrl) {
        if (!rawUrl) return "#";
        try {
            const parsed = new URL(rawUrl, window.location.origin);
            return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : "#";
        } catch {
            return "#";
        }
    }

    function formatBrl(value) {
        return new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
        }).format(Number(value));
    }

    function getCustomerToken() {
        try {
            const raw = localStorage.getItem("_dc_customer");
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            const token = typeof parsed?.token === "string" ? parsed.token.trim() : "";
            return token || null;
        } catch {
            return null;
        }
    }

    function getTokenSignature(token) {
        if (!token) return "";
        let hash = 0;
        for (let i = 0; i < token.length; i++) {
            hash = ((hash << 5) - hash + token.charCodeAt(i)) | 0;
        }
        return `${token.length}:${hash}`;
    }

    function getSyncMeta() {
        try {
            return JSON.parse(localStorage.getItem(SYNC_META_KEY) || "null");
        } catch {
            return null;
        }
    }

    function setSyncMeta(token) {
        try {
            localStorage.setItem(SYNC_META_KEY, JSON.stringify({
                sig: getTokenSignature(token),
                syncedAt: Date.now(),
            }));
        } catch { }
    }

    function shouldRefreshFromCloud(token) {
        const meta = getSyncMeta();
        if (!meta || meta.sig !== getTokenSignature(token)) return true;
        return (Date.now() - Number(meta.syncedAt || 0)) >= CLOUD_SYNC_TTL_MS;
    }

    function hasFreshPrice(item, now = Date.now()) {
        return item?.price != null
            && Number.isFinite(Number(item.price))
            && (now - Number(item.priceUpdatedAt || 0)) < PRICE_CACHE_TTL_MS;
    }

    function getDefaultCustomerName() {
        try {
            const raw = localStorage.getItem("_dc_customer");
            if (!raw) return "";
            const parsed = JSON.parse(raw);
            return String(parsed?.name || parsed?.first_name || "").trim();
        } catch {
            return "";
        }
    }

    function resolveProductImage(rawImage) {
        if (!rawImage) return "#";
        const src = typeof rawImage === "object"
            ? (rawImage.src || rawImage.url || rawImage.original || "")
            : String(rawImage);
        const trimmed = src.trim();
        if (!trimmed) return "#";
        if (/^https?:\/\//i.test(trimmed)) return safeUrl(trimmed);
        return safeUrl(`${CDN_PRODUCT_PREFIX}${trimmed.replace(/^\/+/, "")}`);
    }

    function resolveProductUrl(item) {
        if (item.url) return safeUrl(item.url);
        if (item.slug) {
            return safeUrl(`https://www.setupninja.com.br/${String(item.slug).replace(/^\/+/, "")}`);
        }
        return "#";
    }

    function openFavoritesDb() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: "id" });
                }
            };

            request.onsuccess = (event) => {
                const db = event.target.result;
                db.onversionchange = () => db.close();

                if (db.objectStoreNames.contains(STORE_NAME)) {
                    resolve(db);
                    return;
                }

                const nextVersion = db.version + 1;
                db.close();

                const upgradeRequest = indexedDB.open(DB_NAME, nextVersion);

                upgradeRequest.onupgradeneeded = (upgradeEvent) => {
                    const upgradedDb = upgradeEvent.target.result;
                    if (!upgradedDb.objectStoreNames.contains(STORE_NAME)) {
                        upgradedDb.createObjectStore(STORE_NAME, { keyPath: "id" });
                    }
                };

                upgradeRequest.onsuccess = (upgradeEvent) => {
                    const upgradedDb = upgradeEvent.target.result;
                    upgradedDb.onversionchange = () => upgradedDb.close();
                    resolve(upgradedDb);
                };

                upgradeRequest.onerror = () => reject(upgradeRequest.error);
                upgradeRequest.onblocked = () => reject(new Error("IndexedDB upgrade blocked"));
            };

            request.onerror = () => reject(request.error);
        });
    }

    async function getAllFavorites() {
        const db = await openFavoritesDb();
        try {
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, "readonly");
                const store = tx.objectStore(STORE_NAME);
                const req = store.getAll();
                req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
                req.onerror = () => reject(req.error);
            });
        } finally {
            db.close();
        }
    }

    async function removeFavoriteById(id) {
        const db = await openFavoritesDb();
        try {
            await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, "readwrite");
                const store = tx.objectStore(STORE_NAME);
                const req = store.delete(id);
                req.onsuccess = () => resolve();
                req.onerror = () => reject(req.error);
                tx.onerror = () => reject(tx.error);
            });
        } finally {
            db.close();
        }
    }

    async function replaceLocalFavorites(items) {
        const db = await openFavoritesDb();
        try {
            await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, "readwrite");
                const store = tx.objectStore(STORE_NAME);
                store.clear();
                items.forEach((item) => store.put(item));
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject(tx.error);
            });
        } finally {
            db.close();
        }
    }

    async function savePriceCacheToLocal(items, priceMap) {
        if (!items.length || !priceMap || !Object.keys(priceMap).length) return items;
        const now = Date.now();
        const updated = items.map((item) => {
            const info = priceMap[String(item.id)];
            if (!info) return item;
            return {
                ...item,
                price: info.price ?? item.price ?? null,
                inStock: info.inStock !== false,
                priceUpdatedAt: now,
            };
        });

        const db = await openFavoritesDb();
        try {
            await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, "readwrite");
                const store = tx.objectStore(STORE_NAME);
                updated.forEach((item) => store.put(item));
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject(tx.error);
            });
        } finally {
            db.close();
        }
        return updated;
    }

    function normalizeApiProducts(products, { markSynced = false } = {}) {
        const now = Date.now();
        return (Array.isArray(products) ? products : [])
            .filter((p) => p && p.found !== false)
            .map((p) => ({
                id: String(p.id || p.productId || p.sku || ""),
                name: p.name || p.title || "Produto",
                image: p.image || p.img || p.images?.[0] || "",
                url: p.url || (p.slug ? `https://www.setupninja.com.br/${String(p.slug).replace(/^\/+/, "")}` : "#"),
                price: p.price ?? null,
                inStock: p.inStock !== false,
                priceUpdatedAt: p.price != null ? now : 0,
                ...(markSynced ? { synced: true } : {}),
            }))
            .filter((p) => p.id);
    }

    async function fetchCloudFavorites(token) {
        const response = await fetch(`${API_BASE_URL}/favorites`, {
            method: "GET",
            headers: { "Authorization": `Bearer ${token}` },
        });
        if (response.status === 401) throw new Error("UNAUTHORIZED");
        const json = await response.json().catch(() => null);
        if (!response.ok || !json?.success) {
            throw new Error(json?.message || "Erro ao carregar favoritos da nuvem.");
        }
        return json;
    }

    async function syncCloudFavorites(token, productIds) {
        const response = await fetch(`${API_BASE_URL}/favorites/sync`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({ productIds: productIds.map(String).slice(0, 100) }),
        });
        if (response.status === 401) throw new Error("UNAUTHORIZED");
        const json = await response.json().catch(() => null);
        if (!response.ok || !json?.success) {
            throw new Error(json?.message || "Erro ao sincronizar favoritos.");
        }
        return json;
    }

    async function removeCloudFavoriteById(token, id) {
        const response = await fetch(`${API_BASE_URL}/favorites/${encodeURIComponent(String(id))}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` },
        });
        if (response.status === 401) throw new Error("UNAUTHORIZED");
        if (response.status === 404) return;
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
    }

    async function fetchBatchPrices(productIds) {
        if (!productIds.length) return {};
        try {
            const response = await fetch(`${API_BASE_URL}/products/prices/batch`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productIds: productIds.map(String) }),
            });
            if (!response.ok) return {};
            const json = await response.json();
            return json?.prices && typeof json.prices === "object" ? json.prices : {};
        } catch (err) {
            console.error("[Favoritos] Erro ao buscar preços em lote:", err);
            return {};
        }
    }

    async function createSharedList({ title, products, customerName }) {
        const response = await fetch(`${API_BASE_URL}/favorites/lists`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: title || "Lista de favoritos",
                products: products.map(String),
                customer: { name: customerName || "Cliente" },
            }),
        });

        const json = await response.json().catch(() => null);
        if (!response.ok || !json?.success || !json?.data?.uuid) {
            throw new Error(json?.message || "Não foi possível gerar o link de compartilhamento.");
        }
        return json.data;
    }

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) return;

        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
            #${OVERLAY_ID} {
                position: fixed;
                inset: 0;
                z-index: 999999;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 16px;
                background: rgba(0, 0, 0, 0.72);
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
                transition: opacity 0.22s ease, visibility 0.22s ease;
                font-family: inherit;
            }

            #${OVERLAY_ID}.is-open {
                opacity: 1;
                visibility: visible;
                pointer-events: auto;
            }

            .nf-modal {
                width: 100%;
                max-width: 540px;
                max-height: min(75vh, 480px);
                background: #141414;
                color: #f5f5f5;
                border-radius: 12px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72);
                display: flex;
                flex-direction: column;
                overflow: hidden;
                transform: translateY(10px) scale(0.98);
                transition: transform 0.22s ease;
            }

            #${OVERLAY_ID}.is-open .nf-modal {
                transform: translateY(0) scale(1);
            }

            .nf-header {
                position: relative;
                flex-shrink: 0;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                padding: 16px 22px;
                background-color: #ff7300;
                background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 540 64' fill='none'><path d='M320 64 C326 42 332 20 340 0' stroke='%23ffffff' stroke-opacity='0.35' stroke-width='1.2'/><path d='M456 0 C456 26 462 46 472 64' stroke='%23ffffff' stroke-opacity='0.35' stroke-width='1.2'/><path d='M476 0 C474 24 468 44 458 64' stroke='%23ffffff' stroke-opacity='0.35' stroke-width='1.2'/></svg>");
                background-repeat: no-repeat;
                background-position: right center;
                background-size: cover;
            }

            .nf-header-titles {
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 3px;
            }

            .nf-title {
                margin: 0;
                font-family: "Barlow Condensed", sans-serif;
                font-size: 26px;
                font-weight: 800;
                letter-spacing: 0.3px;
                line-height: 1;
                color: #ffffff;
            }

            .nf-subtitle {
                margin: 0;
                font-size: 13px;
                font-weight: 600;
                color: rgba(255, 255, 255, 0.9);
            }

            .nf-header-actions {
                display: flex;
                align-items: center;
                gap: 4px;
                flex-shrink: 0;
            }

            .nf-close,
            .nf-header-icon-btn {
                width: 38px;
                height: 38px;
                border: none;
                border-radius: 100%;
                background: transparent;
                color: #ffffff;
                cursor: pointer;
                flex-shrink: 0;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.18s ease, filter 0.18s ease;
            }

            .nf-header-icon-btn[hidden] {
                display: none;
            }

            .nf-close svg,
            .nf-header-icon-btn svg {
                width: 20px;
                height: 20px;
            }

            .nf-close:hover,
            .nf-header-icon-btn:hover {
                transform: translateY(-2px);
                filter: brightness(0.9);
            }

            .nf-body {
                padding: 12px 16px 16px;
                overflow-y: auto;
                min-height: 0;
                flex: 1;
                overscroll-behavior: contain;
                scrollbar-width: thin;
                scrollbar-color: #ff7300 rgba(255, 255, 255, 0.06);
            }

            .nf-body::-webkit-scrollbar {
                width: 6px;
            }

            .nf-body::-webkit-scrollbar-track {
                background: rgba(255, 255, 255, 0.06);
                border-radius: 999px;
            }

            .nf-body::-webkit-scrollbar-thumb {
                background: #ff7300;
                border-radius: 999px;
            }

            .nf-body::-webkit-scrollbar-thumb:hover {
                background: #e06500;
            }

            .nf-list {
                list-style: none;
                margin: 0;
                padding: 0;
                display: flex;
                flex-direction: column;
                gap: 6px;
            }

            .nf-item {
                display: flex;
                align-items: center;
                gap: 14px;
                padding: 10px 8px;
                border-radius: 8px;
                background: transparent;
                cursor: pointer;
                transition: background 0.15s ease;
            }

            .nf-item:hover {
                background: rgba(255, 255, 255, 0.04);
            }

            .nf-thumb {
                flex-shrink: 0;
                width: 60px;
                height: 60px;
                padding: 3px;
                box-sizing: border-box;
                border-radius: 8px;
                overflow: hidden;
                background: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .nf-thumb img {
                width: 100%;
                height: 100%;
                object-fit: contain;
                display: block;
            }

            .nf-info {
                flex: 1;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 5px;
            }

            .nf-name {
                color: #ffffff;
                text-decoration: none;
                font-size: 15px;
                font-weight: 700;
                line-height: 1.35;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }

            .nf-name:hover {
                color: #ff8c33;
            }

            .nf-price-row {
                display: flex;
                align-items: center;
                gap: 8px;
                min-height: 18px;
            }

            .nf-price {
                color: #00CE3E;
                font-size: 15px;
                font-weight: 800;
                line-height: 1;
            }

            .nf-pix-label {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                color: #00CE3E;
                font-size: 12.5px;
                font-weight: 600;
                line-height: 1;
                opacity: 0.9;
            }

            .nf-pix-label svg {
                width: 13px;
                height: 13px;
                flex-shrink: 0;
            }

            .nf-skeleton {
                display: inline-block;
                border-radius: 4px;
                background: linear-gradient(90deg, rgba(255, 255, 255, 0.06) 25%, rgba(255, 255, 255, 0.14) 50%, rgba(255, 255, 255, 0.06) 75%);
                background-size: 200% 100%;
                animation: nf-shimmer 1.2s ease-in-out infinite;
                vertical-align: middle;
            }

            .nf-skeleton-price {
                width: 82px;
                height: 14px;
            }

            .nf-skeleton-total {
                width: 96px;
                height: 16px;
                margin-left: 6px;
            }

            @keyframes nf-shimmer {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 0; }
            }

            .nf-out-of-stock {
                color: #f87171;
                font-size: 12.5px;
                font-weight: 700;
            }

            .nf-actions {
                display: flex;
                align-items: center;
                gap: 10px;
                flex-wrap: wrap;
                margin-top: 2px;
            }

            .nf-btn-view,
            .nf-btn-remove,
            .nf-btn-pill {
                box-sizing: border-box;
                height: 36px;
                padding: 0 18px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                line-height: 1;
                font-family: inherit;
                font-size: 14px;
                font-weight: 700;
                letter-spacing: 0.3px;
                border-radius: 999px !important;
                cursor: pointer;
                text-decoration: none;
                transition: transform 0.18s ease, filter 0.18s ease;
            }

            .nf-btn-pill {
                height: 40px;
                padding: 0 22px;
                font-size: 15px;
            }

            .nf-btn-view,
            .nf-btn-pill-primary {
                border: none;
                background: #ff7300;
                color: #ffffff;
            }

            .nf-btn-remove,
            .nf-btn-pill-outline {
                border: 1px solid rgba(255, 255, 255, 0.35);
                background: transparent;
                color: #ffffff;
            }

            .nf-btn-view:hover,
            .nf-btn-pill-primary:hover,
            .nf-btn-remove:hover,
            .nf-btn-pill-outline:hover,
            .nf-btn-checkout:hover {
                transform: translateY(-2px);
                filter: brightness(0.9);
            }

            .nf-btn-checkout {
                width: 100%;
                box-sizing: border-box;
                height: 42px;
                padding: 0 20px;
                border: none;
                border-radius: 999px !important;
                background: #ff7300;
                color: #ffffff;
                font-family: inherit;
                font-size: 15px;
                font-weight: 700;
                letter-spacing: 0.3px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                cursor: pointer;
                transition: transform 0.18s ease, filter 0.18s ease;
            }

            .nf-btn-checkout svg {
                width: 18px;
                height: 18px;
                flex-shrink: 0;
                fill: transparent;
            }

            .nf-footer {
                flex-shrink: 0;
                padding: 12px 18px;
                background: #1a1a1a;
                border-top: 1px solid rgba(255, 255, 255, 0.08);
                display: flex;
                flex-direction: column;
                gap: 10px;
            }

            .nf-footer-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                flex-wrap: wrap;
            }

            .nf-total {
                font-size: 14px;
                color: #b5b5b5;
            }

            .nf-total strong {
                color: #00CE3E;
                font-size: 17px;
                margin-left: 5px;
            }

            .nf-share-form {
                display: flex;
                flex-direction: column;
                gap: 12px;
                padding: 4px 2px;
            }

            .nf-share-note {
                margin: 0;
                padding: 10px 12px;
                border-radius: 8px;
                background: rgba(255, 115, 0, 0.1);
                border: 1px solid rgba(255, 115, 0, 0.28);
                color: #e5e5e5;
                font-size: 13.5px;
                line-height: 1.45;
            }

            .nf-field {
                display: flex;
                flex-direction: column;
                gap: 5px;
            }

            .nf-field-label {
                font-size: 13px;
                font-weight: 600;
                color: #cccccc;
            }

            .nf-field-optional {
                color: #888888;
                font-weight: 400;
            }

            .nf-input {
                width: 100%;
                box-sizing: border-box;
                height: 38px;
                padding: 0 12px;
                border-radius: 8px;
                border: 1px solid rgba(255, 255, 255, 0.16);
                background: #111111;
                color: #ffffff;
                font-family: inherit;
                font-size: 14px;
                outline: none;
            }

            #nf-share-url-input {
                -webkit-user-select: all;
                user-select: all;
            }

            .nf-input:focus {
                border-color: #ff7300;
            }

            .nf-share-actions {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex-wrap: wrap;
            }

            .nf-share-status {
                font-size: 13px;
                color: #00CE3E;
            }

            .nf-share-status.is-error {
                color: #f87171;
            }

            .nf-share-result {
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .nf-share-done {
                display: flex;
                flex-direction: column;
                gap: 14px;
                padding: 6px 2px;
            }

            .nf-share-done-hint {
                margin: 0;
                color: #a3a3a3;
                font-size: 13px;
                line-height: 1.4;
            }

            .nf-share-done-footer {
                display: flex;
                justify-content: flex-end;
            }

            #nf-share-url-input {
                height: 40px;
                background: #0d0d0d;
                border-color: rgba(255, 255, 255, 0.14);
                color: #e5e5e5;
            }

            #nf-copy-share-btn {
                flex-shrink: 0;
            }

            .nf-empty {
                text-align: center;
                padding: 36px 16px;
                color: #a3a3a3;
                font-size: 15px;
                line-height: 1.5;
            }

            .nf-load-more {
                text-align: center;
                padding: 10px 8px 4px;
                font-size: 12.5px;
                color: #888888;
            }

            @media (max-width: 480px) {
                .nf-item {
                    align-items: flex-start;
                }

                .nf-thumb {
                    width: 54px;
                    height: 54px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function ensureModalElements() {
        injectStyles();

        let overlay = document.getElementById(OVERLAY_ID);
        if (overlay) return overlay;

        overlay = document.createElement("div");
        overlay.id = OVERLAY_ID;
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-labelledby", "favorites-modal-title");
        overlay.innerHTML = `
            <div class="nf-modal">
                <div class="nf-header">
                    <div class="nf-header-titles">
                        <h2 id="favorites-modal-title" class="nf-title">Meus Favoritos</h2>
                        <p id="favorites-modal-subtitle" class="nf-subtitle" hidden></p>
                    </div>
                    <div class="nf-header-actions">
                        <button type="button" id="nf-header-share-btn" class="nf-header-icon-btn" aria-label="Compartilhar configuração" title="Compartilhar configuração" hidden>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                        </button>
                        <button type="button" id="nf-close-btn" class="nf-close" aria-label="Fechar favoritos">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M18 6 6 18"></path>
                                <path d="m6 6 12 12"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div id="nf-body" class="nf-body"></div>
                <div id="nf-footer" class="nf-footer" hidden></div>
            </div>
        `;

        document.body.appendChild(overlay);

        overlay.querySelector("#nf-close-btn").addEventListener("click", closeFavoritesModal);
        overlay.querySelector("#nf-header-share-btn").addEventListener("click", () => {
            if (!currentItems.length) return;
            openShareModal();
        });
        overlay.addEventListener("mousedown", (event) => {
            if (event.target === overlay) closeFavoritesModal();
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && overlay.classList.contains("is-open")) {
                closeFavoritesModal();
            }
        });

        overlay.querySelector("#nf-body").addEventListener("click", async (event) => {
            const removeBtn = event.target.closest("[data-remove-favorite-id]");
            if (removeBtn) {
                const id = removeBtn.getAttribute("data-remove-favorite-id");
                if (!id) return;

                removeBtn.disabled = true;
                try {
                    await removeFavoriteById(id);
                    trackClarityEvent("favoritos_removido");
                    window.dispatchEvent(new CustomEvent("ninja:favorites-updated", { detail: { removedId: id } }));
                    await renderLocalFavorites({ preserveVisibleCount: true });

                    const token = getCustomerToken();
                    if (token) {
                        removeCloudFavoriteById(token, id)
                            .then(() => setSyncMeta(token))
                            .catch((cloudErr) => {
                                if (cloudErr.message !== "UNAUTHORIZED") {
                                    console.error("[Favoritos] Erro ao remover na nuvem:", cloudErr);
                                }
                            });
                    }
                } catch (err) {
                    console.error("[Favoritos] Erro ao remover item:", err);
                    removeBtn.disabled = false;
                }
                return;
            }

            if (event.target.closest(".nf-actions") || event.target.closest("a")) {
                return;
            }

            const itemEl = event.target.closest(".nf-item[data-product-url]");
            const productUrl = itemEl?.getAttribute("data-product-url");
            if (productUrl && productUrl !== "#") {
                window.location.href = productUrl;
            }
        });

        overlay.querySelector("#nf-body").addEventListener("scroll", () => {
            const bodyEl = overlay.querySelector("#nf-body");
            if (isShareViewOpen || isLoadingMore || visibleCount >= currentItems.length) return;
            if (bodyEl.scrollTop + bodyEl.clientHeight >= bodyEl.scrollHeight - 80) {
                loadNextPage(bodyEl);
            }
        }, { passive: true });

        return overlay;
    }

    function setHeader(title, subtitle = "") {
        const overlay = ensureModalElements();
        const titleEl = overlay.querySelector("#favorites-modal-title");
        const subtitleEl = overlay.querySelector("#favorites-modal-subtitle");

        titleEl.textContent = title;
        if (subtitle) {
            subtitleEl.textContent = subtitle;
            subtitleEl.hidden = false;
        } else {
            subtitleEl.textContent = "";
            subtitleEl.hidden = true;
        }
    }

    const PIX_LABEL_MARKUP = `<span class="nf-pix-label"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M11.917 11.71a2.05 2.05 0 0 1-1.454-.602l-2.1-2.1a.4.4 0 0 0-.551 0l-2.108 2.108a2.04 2.04 0 0 1-1.454.602h-.414l2.66 2.66c.83.83 2.177.83 3.007 0l2.667-2.668zM4.25 4.282c.55 0 1.066.214 1.454.602l2.108 2.108a.39.39 0 0 0 .552 0l2.1-2.1a2.04 2.04 0 0 1 1.453-.602h.253L9.503 1.623a2.127 2.127 0 0 0-3.007 0l-2.66 2.66h.414z"/><path d="m14.377 6.496-1.612-1.612a.3.3 0 0 1-.114.023h-.733c-.379 0-.75.154-1.017.422l-2.1 2.1a1.005 1.005 0 0 1-1.425 0L5.268 5.32a1.45 1.45 0 0 0-1.018-.422h-.9a.3.3 0 0 1-.109-.021L1.623 6.496c-.83.83-.83 2.177 0 3.008l1.618 1.618a.3.3 0 0 1 .108-.022h.901c.38 0 .75-.153 1.018-.421L7.375 8.57a1.034 1.034 0 0 1 1.426 0l2.1 2.1c.267.268.638.421 1.017.421h.733q.06.001.114.024l1.612-1.612c.83-.83.83-2.178 0-3.008z"/></svg>À vista no pix</span>`;

    function resolveDiscountedPrice(item, priceMap) {
        const priceInfo = priceMap ? priceMap[String(item.id)] : null;
        const rawPrice = priceInfo?.price ?? item.price ?? null;
        if (rawPrice == null) return null;
        const num = Number(rawPrice);
        return Number.isFinite(num) ? num : null;
    }

    function renderListMarkup(items, { priceMap = null, loadingPrices = false } = {}) {
        if (!items.length) {
            return `<div class="nf-empty">Você ainda não salvou nenhum produto nos favoritos.</div>`;
        }

        const listItems = items.map((item) => {
            const id = escapeHtml(item.id ?? "");
            const name = escapeHtml(item.name || "Produto sem nome");
            const image = resolveProductImage(item.image);
            const url = resolveProductUrl(item);

            const priceInfo = priceMap ? priceMap[String(item.id)] : null;
            const resolvedPrice = resolveDiscountedPrice(item, priceMap);
            const inStock = priceInfo ? priceInfo.inStock !== false : item.inStock !== false;

            let priceMarkup = "";
            if (loadingPrices && resolvedPrice == null) {
                priceMarkup = `<span class="nf-skeleton nf-skeleton-price" aria-hidden="true"></span>`;
            } else if (resolvedPrice != null) {
                priceMarkup = `<span class="nf-price">${formatBrl(resolvedPrice)}</span>${PIX_LABEL_MARKUP}`;
            }

            const stockMarkup = !inStock ? `<span class="nf-out-of-stock">Sem estoque</span>` : "";

            return `
                <li class="nf-item" data-product-url="${url}">
                    <a href="${url}" class="nf-thumb">
                        ${image !== "#" ? `<img src="${image}" alt="${name}" loading="lazy" />` : ""}
                    </a>
                    <div class="nf-info">
                        <a href="${url}" class="nf-name">${name}</a>
                        ${(priceMarkup || stockMarkup) ? `<div class="nf-price-row">${priceMarkup}${stockMarkup}</div>` : ""}
                        <div class="nf-actions">
                            <a href="${url}" class="nf-btn-view">Ver produto</a>
                            <button type="button" class="nf-btn-remove" data-remove-favorite-id="${id}">Remover</button>
                        </div>
                    </div>
                </li>
            `;
        }).join("");

        return `<ul class="nf-list">${listItems}</ul>`;
    }

    function calculateTotal(items, priceMap) {
        return items.reduce((sum, item) => {
            const val = resolveDiscountedPrice(item, priceMap);
            return val != null ? sum + val : sum;
        }, 0);
    }

    function buildCartUrlFromIds(productIds, utmSource = "favoritos") {
        let urlBase = "https://www.setupninja.com.br/carrinho/mount?";
        const uniqueIds = [...new Set((Array.isArray(productIds) ? productIds : []).map((id) => String(id || "").trim()).filter(Boolean))];

        uniqueIds.forEach((id, index) => {
            urlBase += `c[${index}][qty]=1&c[${index}][id]=${encodeURIComponent(id)}&`;
        });

        const separator = urlBase.endsWith("?") || urlBase.endsWith("&")
            ? ""
            : urlBase.includes("?")
                ? "&"
                : "?";

        return `${urlBase}${separator}utm_source=${encodeURIComponent(utmSource)}`;
    }

    function redirectToCart(productIds) {
        const ids = (Array.isArray(productIds) ? productIds : []).filter(Boolean);
        if (!ids.length) return;
        trackClarityEvent("favoritos_finalizar_carrinho");
        window.location.href = buildCartUrlFromIds(ids);
    }

    function renderFooter({ items, priceMap, loadingPrices = false }) {
        const overlay = ensureModalElements();
        const footerEl = overlay.querySelector("#nf-footer");
        const shareBtn = overlay.querySelector("#nf-header-share-btn");

        if (shareBtn) {
            shareBtn.hidden = !items.length;
        }

        if (!items.length) {
            footerEl.hidden = true;
            footerEl.innerHTML = "";
            return;
        }

        const total = calculateTotal(items, priceMap);
        let totalMarkup = "";
        if (loadingPrices && total === 0) {
            totalMarkup = `<div class="nf-total">Total:<span class="nf-skeleton nf-skeleton-total" aria-hidden="true"></span></div>`;
        } else if (total > 0) {
            totalMarkup = `<div class="nf-total">Total:<strong>${formatBrl(total)}</strong></div>`;
        }

        footerEl.hidden = false;
        footerEl.innerHTML = `
            ${totalMarkup ? `
                <div class="nf-footer-row">
                    ${totalMarkup}
                    ${PIX_LABEL_MARKUP}
                </div>
            ` : ""}
            <button type="button" id="nf-checkout-btn" class="nf-btn-checkout">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Adicionar ao carrinho
            </button>
        `;

        footerEl.querySelector("#nf-checkout-btn")?.addEventListener("click", () => {
            redirectToCart(currentItems.map((item) => item.id));
        });
    }

    function renderVisiblePage(items, bodyEl, { priceMap = null, loadingPrices = false } = {}) {
        const scrollTop = bodyEl.scrollTop;
        const slice = items.slice(0, visibleCount);
        const hasMore = visibleCount < items.length;
        const moreMarkup = hasMore
            ? `<div class="nf-load-more">Mostrando ${slice.length} de ${items.length} — role para ver mais</div>`
            : "";

        bodyEl.innerHTML = `${renderListMarkup(slice, { priceMap, loadingPrices })}${moreMarkup}`;
        bodyEl.scrollTop = scrollTop;
    }

    async function loadNextPage(bodyEl) {
        if (isLoadingMore || visibleCount >= currentItems.length) return;
        isLoadingMore = true;

        const prevCount = visibleCount;
        visibleCount = Math.min(visibleCount + PAGE_SIZE, currentItems.length);
        const newlyVisible = currentItems.slice(prevCount, visibleCount);

        const now = Date.now();
        const staleIds = newlyVisible
            .filter((item) => !hasFreshPrice(item, now))
            .map((item) => String(item.id));

        renderVisiblePage(currentItems, bodyEl, { loadingPrices: staleIds.length > 0 });

        try {
            if (staleIds.length > 0) {
                const priceMap = await fetchBatchPrices(staleIds);
                const updatedItems = await savePriceCacheToLocal(currentItems, priceMap).catch(() => currentItems);
                currentItems = updatedItems;

                if (!isShareViewOpen) {
                    renderVisiblePage(updatedItems, bodyEl, { priceMap, loadingPrices: false });
                    renderFooter({ items: updatedItems, priceMap, loadingPrices: false });
                }
            }
        } finally {
            isLoadingMore = false;
        }
    }

    function openShareModal() {
        const overlay = ensureModalElements();
        const bodyEl = overlay.querySelector("#nf-body");
        const footerEl = overlay.querySelector("#nf-footer");
        const shareBtn = overlay.querySelector("#nf-header-share-btn");

        isShareViewOpen = true;
        if (shareBtn) shareBtn.hidden = true;
        footerEl.hidden = true;
        footerEl.innerHTML = "";
        setHeader("Compartilhar Favoritos");

        const defaultName = escapeHtml(getDefaultCustomerName());
        bodyEl.innerHTML = `
            <div class="nf-share-form">
                <p class="nf-share-note">Essas informações serão exibidas publicamente na página da lista compartilhada.</p>
                <div class="nf-field">
                    <label for="nf-share-title" class="nf-field-label">Nome da lista <span class="nf-field-optional">(opcional)</span></label>
                    <input type="text" id="nf-share-title" class="nf-input" placeholder="Lista de favoritos" maxlength="80" />
                </div>
                <div class="nf-field">
                    <label for="nf-share-author" class="nf-field-label">Seu nome <span class="nf-field-optional">(opcional)</span></label>
                    <input type="text" id="nf-share-author" class="nf-input" placeholder="Cliente" value="${defaultName}" maxlength="60" />
                </div>
                <div class="nf-share-actions">
                    <span id="nf-share-status" class="nf-share-status"></span>
                    <div style="display:flex;gap:8px;">
                        <button type="button" id="nf-share-cancel" class="nf-btn-pill nf-btn-pill-outline">Voltar</button>
                        <button type="button" id="nf-share-submit" class="nf-btn-pill nf-btn-pill-primary">Gerar link</button>
                    </div>
                </div>
            </div>
        `;

        const statusEl = bodyEl.querySelector("#nf-share-status");
        const submitBtn = bodyEl.querySelector("#nf-share-submit");

        bodyEl.querySelector("#nf-share-cancel").addEventListener("click", () => {
            renderLocalFavorites();
        });

        submitBtn.addEventListener("click", async () => {
            const title = bodyEl.querySelector("#nf-share-title").value.trim() || "Lista de favoritos";
            const customerName = bodyEl.querySelector("#nf-share-author").value.trim() || "Cliente";

            submitBtn.disabled = true;
            submitBtn.textContent = "Gerando...";
            statusEl.className = "nf-share-status";
            statusEl.textContent = "";

            try {
                const created = await createSharedList({
                    title,
                    products: currentItems.map((item) => item.id),
                    customerName,
                });

                trackClarityEvent("favoritos_lista_compartilhada");
                const finalUrl = `${SHARE_LIST_URL}${encodeURIComponent(created.uuid)}`;

                let copied = false;
                try {
                    await navigator.clipboard.writeText(finalUrl);
                    copied = true;
                } catch { }

                bodyEl.innerHTML = `
                    <div class="nf-share-done">
                        <div class="nf-share-result">
                            <input type="text" id="nf-share-url-input" class="nf-input" readonly value="${escapeHtml(finalUrl)}" />
                            <button type="button" id="nf-copy-share-btn" class="nf-btn-pill nf-btn-pill-primary">${copied ? "Copiado!" : "Copiar"}</button>
                        </div>
                        <p class="nf-share-done-hint">Qualquer pessoa com o link pode visualizar sua lista.</p>
                        <div class="nf-share-done-footer">
                            <button type="button" id="nf-share-back" class="nf-btn-pill nf-btn-pill-outline">Voltar</button>
                        </div>
                    </div>
                `;

                const urlInput = bodyEl.querySelector("#nf-share-url-input");
                const copyBtn = bodyEl.querySelector("#nf-copy-share-btn");

                urlInput.addEventListener("click", () => urlInput.select());
                urlInput.addEventListener("focus", () => urlInput.select());

                bodyEl.querySelector("#nf-share-back").addEventListener("click", () => {
                    renderLocalFavorites();
                });

                copyBtn.addEventListener("click", async () => {
                    urlInput.select();
                    try {
                        await navigator.clipboard.writeText(finalUrl);
                    } catch {
                        document.execCommand("copy");
                    }
                    copyBtn.textContent = "Copiado!";
                });
            } catch (err) {
                statusEl.className = "nf-share-status is-error";
                statusEl.textContent = err.message || "Erro ao compartilhar.";
                submitBtn.disabled = false;
                submitBtn.textContent = "Gerar link";
            }
        });
    }

    async function refreshStalePrices(items, bodyEl) {
        const now = Date.now();
        const visibleSlice = items.slice(0, visibleCount);
        const staleIds = visibleSlice
            .filter((item) => !hasFreshPrice(item, now))
            .map((item) => String(item.id));

        if (!staleIds.length) return items;

        const priceMap = await fetchBatchPrices(staleIds);
        const updatedItems = await savePriceCacheToLocal(items, priceMap).catch(() => items);

        currentItems = updatedItems;
        if (!isShareViewOpen) {
            renderVisiblePage(updatedItems, bodyEl, { priceMap, loadingPrices: false });
            renderFooter({ items: updatedItems, priceMap, loadingPrices: false });
        }
        return updatedItems;
    }

    async function renderLocalFavorites({ preserveVisibleCount = false } = {}) {
        const overlay = ensureModalElements();
        const bodyEl = overlay.querySelector("#nf-body");
        isShareViewOpen = false;
        setHeader("Meus Favoritos");

        try {
            const localItems = await getAllFavorites();
            const now = Date.now();
            visibleCount = preserveVisibleCount
                ? Math.max(PAGE_SIZE, Math.min(visibleCount, localItems.length))
                : Math.min(PAGE_SIZE, localItems.length);

            const hasStalePrices = localItems.slice(0, visibleCount).some((item) => !hasFreshPrice(item, now));

            currentItems = localItems;
            renderVisiblePage(localItems, bodyEl, { loadingPrices: hasStalePrices });
            renderFooter({ items: localItems, priceMap: null, loadingPrices: hasStalePrices });

            const token = getCustomerToken();
            if (token) {
                const unsynced = localItems.filter((item) => item.synced !== true);

                if (unsynced.length > 0 || shouldRefreshFromCloud(token)) {
                    try {
                        const cloudData = unsynced.length > 0
                            ? await syncCloudFavorites(token, unsynced.map((item) => item.id))
                            : await fetchCloudFavorites(token);

                        const cloudItems = normalizeApiProducts(cloudData.products, { markSynced: true });
                        await replaceLocalFavorites(cloudItems).catch(() => {});
                        setSyncMeta(token);
                        currentItems = cloudItems;
                        visibleCount = preserveVisibleCount
                            ? Math.max(PAGE_SIZE, Math.min(visibleCount, cloudItems.length))
                            : Math.min(PAGE_SIZE, cloudItems.length);

                        if (!isShareViewOpen) {
                            renderVisiblePage(cloudItems, bodyEl, { loadingPrices: false });
                            renderFooter({ items: cloudItems, priceMap: null, loadingPrices: false });
                        }
                        return;
                    } catch (cloudErr) {
                        if (cloudErr.message !== "UNAUTHORIZED") {
                            console.error("[Favoritos] Erro ao sincronizar favoritos na nuvem:", cloudErr);
                        }
                    }
                }
            }

            if (localItems.length && hasStalePrices) {
                await refreshStalePrices(localItems, bodyEl);
            }
        } catch (err) {
            console.error("[Favoritos] Erro ao carregar favoritos:", err);
            bodyEl.innerHTML = `<div class="nf-empty">Não foi possível carregar seus favoritos no momento.</div>`;
        }
    }

    async function showFavoritesModal() {
        const overlay = ensureModalElements();

        if (!overlay.classList.contains("is-open")) {
            previousBodyOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            overlay.classList.add("is-open");
            trackClarityEvent("favoritos_modal_aberto");
        }

        await renderLocalFavorites();
        overlay.querySelector("#nf-close-btn")?.focus();
    }

    function closeFavoritesModal() {
        const overlay = document.getElementById(OVERLAY_ID);
        if (!overlay || !overlay.classList.contains("is-open")) return;

        overlay.classList.remove("is-open");
        document.body.style.overflow = previousBodyOverflow;
        lastTriggerEl?.focus();
    }

    document.addEventListener("click", (event) => {
        const trigger = event.target.closest(FAVORITES_TRIGGER_SELECTOR);
        if (!trigger) return;
        event.preventDefault();
        lastTriggerEl = trigger;
        showFavoritesModal();
    });
})();
