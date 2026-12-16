(() => {
    const favoritesButton = document.querySelector("#favoriteProductBtn");
    if (!favoritesButton) return;

    const currentScript = document.currentScript;
    const product = {
        id: String(currentScript?.dataset.productId ?? favoritesButton.getAttribute("data-product-id") ?? "").trim(),
        name: currentScript?.dataset.productName ?? favoritesButton.getAttribute("data-product-name"),
        image: currentScript?.dataset.productImage ?? favoritesButton.getAttribute("data-product-image"),
        url: currentScript?.dataset.productUrl ?? favoritesButton.getAttribute("data-product-url"),
    };

    if (!product.id || product.name == null || product.image == null || product.url == null) return;

    const API_BASE_URL = "https://api.setupninjainfo.com.br";
    const DB_NAME = "SetupNinjaDB";
    const STORE_NAME = "produtos_favoritos";
    const SYNC_META_KEY = "ninja_favorites_sync_meta";
    const CLOUD_SYNC_TTL_MS = 10 * 60 * 1000;
    const COUNT_CACHE_KEY = "ninja_favorites_count_cache";
    const COUNT_CACHE_TTL_MS = 4 * 60 * 60 * 1000;
    const CDN_PRODUCT_PREFIX = "https://cdn.dooca.store/174137/products/";

    let isBusy = false;
    let currentFavoriteCount = null;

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

    function setButtonState(isFavorite) {
        const active = Boolean(isFavorite);
        favoritesButton.classList.toggle("is-favorited", active);
        favoritesButton.setAttribute("aria-pressed", active ? "true" : "false");
        favoritesButton.setAttribute("data-tooltip", active ? "Remover dos favoritos" : "Favoritar produto");
    }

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

    function playClickAnimation() {
        favoritesButton.classList.remove("is-animating");
        void favoritesButton.offsetWidth;
        favoritesButton.classList.add("is-animating");
        setTimeout(() => {
            favoritesButton.classList.remove("is-animating");
        }, 450);
    }

    function formatFavoriteCount(count) {
        const value = Math.max(0, Math.floor(Number(count) || 0));
        if (value >= 1_000_000) {
            return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "").replace(".", ",")}mi`;
        }
        if (value >= 1000) {
            if (value >= 10_000 || value % 1000 === 0) {
                return `${Math.floor(value / 1000)}mil`;
            }
            return `${(value / 1000).toFixed(1).replace(".", ",")}mil`;
        }
        return String(value);
    }

    function setFavoriteCount(count) {
        const numeric = Number(count);
        if (!Number.isFinite(numeric) || numeric < 0) return;

        currentFavoriteCount = Math.floor(numeric);
        const countEl = favoritesButton.querySelector(".trail-action-fav-count");

        if (countEl) {
            countEl.classList.remove("is-loading-count");
            countEl.textContent = formatFavoriteCount(currentFavoriteCount);
        }
    }

    function getCountCache() {
        try {
            const parsed = JSON.parse(localStorage.getItem(COUNT_CACHE_KEY) || "{}");
            return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch {
            return {};
        }
    }

    function getCachedFavoriteCount(productId) {
        const entry = getCountCache()[String(productId)];
        if (!entry) return null;
        const numeric = Number(entry.count);
        const updatedAt = Number(entry.updatedAt || 0);
        if (!Number.isFinite(numeric) || numeric < 0) return null;
        if ((Date.now() - updatedAt) >= COUNT_CACHE_TTL_MS) return null;
        return Math.floor(numeric);
    }

    function saveCachedFavoriteCount(productId, count) {
        const numeric = Number(count);
        if (!Number.isFinite(numeric) || numeric < 0) return;
        try {
            const cache = getCountCache();
            cache[String(productId)] = {
                count: Math.floor(numeric),
                updatedAt: Date.now(),
            };
            const trimmed = Object.entries(cache)
                .sort((a, b) => Number(a[1]?.updatedAt || 0) - Number(b[1]?.updatedAt || 0))
                .slice(-100);
            localStorage.setItem(COUNT_CACHE_KEY, JSON.stringify(Object.fromEntries(trimmed)));
        } catch { }
    }

    async function fetchFavoriteCount() {
        const cached = getCachedFavoriteCount(product.id);
        if (cached !== null) {
            setFavoriteCount(cached);
            return;
        }

        const countEl = favoritesButton.querySelector(".trail-action-fav-count");
        if (countEl) {
            countEl.classList.add("is-loading-count");
        }

        try {
            const res = await fetch(`${API_BASE_URL}/favorites/count/${encodeURIComponent(product.id)}`);
            if (!res.ok) return;
            const json = await res.json();
            if (json?.success && json.count != null) {
                setFavoriteCount(json.count);
                saveCachedFavoriteCount(product.id, json.count);
            }
        } catch (err) {
            console.error("[Favoritos] Erro ao buscar contador:", err);
        } finally {
            countEl?.classList.remove("is-loading-count");
        }
    }

    function openDatabase() {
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

    async function getAllLocalFavorites(db) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readonly");
            const store = tx.objectStore(STORE_NAME);
            const req = store.getAll();
            req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
            req.onerror = () => reject(req.error);
        });
    }

    async function checkLocalFavorite(db) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readonly");
            const store = tx.objectStore(STORE_NAME);
            const req = store.get(product.id);
            req.onsuccess = () => resolve(Boolean(req.result));
            req.onerror = () => reject(req.error);
        });
    }

    async function upsertLocalFavorite(db, item) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            tx.objectStore(STORE_NAME).put(item);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    async function deleteLocalFavorite(db, id) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            tx.objectStore(STORE_NAME).delete(String(id));
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    function normalizeCloudProduct(p) {
        const rawImage = p.image || p.img || p.images?.[0] || "";
        const image = /^https?:\/\//i.test(String(rawImage))
            ? rawImage
            : (rawImage ? `${CDN_PRODUCT_PREFIX}${String(rawImage).replace(/^\/+/, "")}` : "");
        const url = p.url || (p.slug ? `https://www.setupninja.com.br/${String(p.slug).replace(/^\/+/, "")}` : "");
        return {
            id: String(p.id || p.productId || p.sku || ""),
            name: p.name || p.title || "Produto",
            image,
            url,
            price: p.price ?? null,
            inStock: p.inStock !== false,
            priceUpdatedAt: p.price != null ? Date.now() : 0,
            synced: true,
        };
    }

    async function replaceLocalWithCloud(db, cloudProducts) {
        const normalized = (Array.isArray(cloudProducts) ? cloudProducts : [])
            .filter((p) => p && p.found !== false)
            .map(normalizeCloudProduct)
            .filter((p) => p.id);

        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const store = tx.objectStore(STORE_NAME);
            store.clear();
            normalized.forEach((item) => store.put(item));
            tx.oncomplete = () => resolve(normalized);
            tx.onerror = () => reject(tx.error);
        });
    }

    async function syncAndRefreshFromCloud(db, token) {
        const localItems = await getAllLocalFavorites(db);
        const unsynced = localItems.filter((item) => item.synced !== true);

        if (unsynced.length > 0) {
            const res = await fetch(`${API_BASE_URL}/favorites/sync`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({
                    productIds: unsynced.map((item) => String(item.id)).slice(0, 100),
                }),
            });
            if (res.status === 401) throw new Error("UNAUTHORIZED");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json = await res.json();
            const merged = await replaceLocalWithCloud(db, json?.products);
            setSyncMeta(token);
            return merged.some((item) => item.id === product.id);
        }

        if (shouldRefreshFromCloud(token)) {
            const res = await fetch(`${API_BASE_URL}/favorites`, {
                method: "GET",
                headers: { "Authorization": `Bearer ${token}` },
            });
            if (res.status === 401) throw new Error("UNAUTHORIZED");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json = await res.json();
            const cloudItems = await replaceLocalWithCloud(db, json?.products);
            setSyncMeta(token);
            return cloudItems.some((item) => item.id === product.id);
        }

        return checkLocalFavorite(db);
    }

    async function toggleCloudFavorite(token, nextState) {
        const url = nextState
            ? `${API_BASE_URL}/favorites`
            : `${API_BASE_URL}/favorites/${encodeURIComponent(product.id)}`;

        const options = nextState
            ? {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({ productId: product.id }),
            }
            : {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` },
            };

        const res = await fetch(url, options);
        if (res.status === 401) throw new Error("UNAUTHORIZED");
        if (!nextState && res.status === 404) return;
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
    }

    async function initialize() {
        let db = null;
        try {
            db = await openDatabase();
            const isLocalFav = await checkLocalFavorite(db);
            setButtonState(isLocalFav);
        } catch (err) {
            console.error("[Favoritos] Erro ao abrir IndexedDB:", err);
        }

        fetchFavoriteCount();

        const token = getCustomerToken();
        if (token && db) {
            try {
                const isCloudFav = await syncAndRefreshFromCloud(db, token);
                setButtonState(isCloudFav);
            } catch (err) {
                if (err.message !== "UNAUTHORIZED") {
                    console.error("[Favoritos] Erro ao sincronizar em segundo plano:", err);
                }
            }
        }

        favoritesButton.addEventListener("click", async () => {
            if (isBusy || !db) return;
            isBusy = true;

            const activeToken = getCustomerToken();
            const nextState = !favoritesButton.classList.contains("is-favorited");
            const previousCount = currentFavoriteCount;

            setButtonState(nextState);
            playClickAnimation();
            trackClarityEvent(nextState ? "favoritos_adicionado" : "favoritos_removido");
            if (activeToken && currentFavoriteCount != null) {
                const updatedCount = nextState ? currentFavoriteCount + 1 : Math.max(0, currentFavoriteCount - 1);
                setFavoriteCount(updatedCount);
                saveCachedFavoriteCount(product.id, updatedCount);
            }
            window.dispatchEvent(new CustomEvent("ninja:favorites-updated", {
                detail: { id: product.id, favorited: nextState },
            }));

            try {
                if (activeToken) {
                    try {
                        await toggleCloudFavorite(activeToken, nextState);
                        if (nextState) {
                            await upsertLocalFavorite(db, { ...product, synced: true });
                        } else {
                            await deleteLocalFavorite(db, product.id);
                        }
                        setSyncMeta(activeToken);
                    } catch (err) {
                        if (previousCount != null) {
                            setFavoriteCount(previousCount);
                            saveCachedFavoriteCount(product.id, previousCount);
                        }
                        if (nextState) {
                            await upsertLocalFavorite(db, { ...product, synced: false });
                        } else {
                            await deleteLocalFavorite(db, product.id);
                        }
                    }
                } else if (nextState) {
                    await upsertLocalFavorite(db, { ...product, synced: false });
                } else {
                    await deleteLocalFavorite(db, product.id);
                }
            } catch (err) {
                console.error("[Favoritos] Erro ao salvar favorito:", err);
            } finally {
                isBusy = false;
            }
        });

        window.addEventListener("ninja:favorites-updated", (event) => {
            const detail = event.detail || {};
            if (detail.removedId && String(detail.removedId) === product.id) {
                const wasFavorited = favoritesButton.classList.contains("is-favorited");
                setButtonState(false);
                if (wasFavorited && getCustomerToken() && currentFavoriteCount != null) {
                    const updatedCount = Math.max(0, currentFavoriteCount - 1);
                    setFavoriteCount(updatedCount);
                    saveCachedFavoriteCount(product.id, updatedCount);
                }
            } else if (detail.id && String(detail.id) === product.id && typeof detail.favorited === "boolean") {
                setButtonState(detail.favorited);
            }
        });
    }

    initialize();
})();
