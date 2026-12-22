window.TA_URL = "https://app.tagy.com.br/api/";
window.TA_OPTS = { tags: [] };
(() => {
    const style = document.createElement("style");
    style.innerHTML = `[TA_data-theme=brasilia]{position:relative}[TA_data-theme=amazonas]{position:relative}[TA_data-theme=baires]{position:relative}.TA_toasts{position:fixed;top:0;left:0;bottom:0;right:0;z-index:99999;pointer-events:none;display:flex;flex-direction:column;align-items:flex-end;justify-content:flex-end;margin:20px;gap:6px}.TA_toasts p,.TA_toasts button{font-family:var(--MF-default-font);margin-bottom:0;letter-spacing:inherit;text-transform:initial}.TA_toasts button{cursor:pointer;pointer-events:all}.TA_toasts button:hover{text-decoration:underline}.TA_toasts div{display:flex;align-items:center;justify-content:flex-start;gap:8px;background:rgba(71,71,71,.93);color:#fff;font-size:.9rem;font-weight:500;border-radius:8px;padding:12px;box-shadow:0 1px 6px 0 rgba(0,0,0,.06),0 2px 32px 0 rgba(0,0,0,.16);opacity:0;transform:translateX(100%);transition:transform .5s ease,opacity .3s ease-in-out}.TA_toasts div.slide-in{opacity:1;transform:translateX(0)}.TA_toasts div.slide-out{opacity:0;transform:translateX(100%);transition:transform .5s ease,opacity .3s ease-in-out}.TA_toasts div svg{width:24px;height:24px;fill:#fff}.TA_toasts div p{margin:0;font-size:14px}.TA_toasts div button{margin-left:auto;display:flex;align-items:center;justify-content:center;gap:8px;background:none;outline:0;border:0;font-weight:500;color:#c2d7ff;fill:#c2d7ff;font-size:14px;padding:0}.TA_toasts div button svg{fill:unset}@media(max-width: 766px){.TA_toasts div{width:-webkit-fill-available}}.TA--tag{position:absolute;top:0;right:0;left:0;bottom:0;background:rgba(0,0,0,0) !important;z-index:9;display:flex;align-items:flex-start;justify-content:flex-end;width:100%;font-weight:500;pointer-events:none;flex-wrap:wrap;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif}.TA--tag>img{display:inline-flex;max-width:100%;max-height:100%;margin:7px}.TA--tag>img.hidden{display:none}.TA--tag>img[data-talink]{cursor:pointer;pointer-events:all}.TA--tag>img[data-talink]:hover{opacity:.8}.TA--tag span{position:relative;background:#eee;border-radius:4px;font-size:13px;font-weight:500;color:#000;padding:4px 8px;display:inline-block;transition:all .3s;white-space:break-spaces;min-width:fit-content;word-break:break-word;height:auto !important}.TA--tag span[data-talink]{cursor:pointer;pointer-events:all}.TA--tag span[data-talink]:hover{opacity:.8}.TA--tag span[disabled]{filter:grayscale(0.4);opacity:.6;pointer-events:none}.TA--tag span svg{pointer-events:none;width:20px;height:20px;flex-shrink:0;vertical-align:middle;margin-right:5px;display:inline-block}.TA--tag span.hidden{display:none}[data-ta-hide-native-discount] .product-item-offer-label,[data-ta-hide-native-discount] .label.js-offer-label{display:none !important}.lds-dual-ring{display:inline-block;width:35px;height:25px}.lds-dual-ring:after{content:" ";display:block;width:20px;height:20px;margin:3px 7px;border-radius:50%;border:2px solid #fff;border-color:#fff rgba(0,0,0,0) #fff rgba(0,0,0,0);-webkit-animation:lds-dual-ring 1.2s linear infinite;animation:lds-dual-ring 1.2s linear infinite}@keyframes lds-dual-ring{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@media(min-width: 766px){.js-product-container:hover .TA--show{opacity:1}.TA--show{opacity:0;transition:all .4s ease}}`;
    document.head.appendChild(style);
})();
(() => {
    var $ = {
        "bx bx-heart":
            '<path d="M12 4.595a5.904 5.904 0 0 0-3.996-1.558 5.942 5.942 0 0 0-4.213 1.758c-2.353 2.363-2.352 6.059.002 8.412l7.332 7.332c.17.299.498.492.875.492a.99.99 0 0 0 .792-.409l7.415-7.415c2.354-2.354 2.354-6.049-.002-8.416a5.938 5.938 0 0 0-4.209-1.754A5.906 5.906 0 0 0 12 4.595zm6.791 1.61c1.563 1.571 1.564 4.025.002 5.588L12 18.586l-6.793-6.793c-1.562-1.563-1.561-4.017-.002-5.584.76-.756 1.754-1.172 2.799-1.172s2.035.416 2.789 1.17l.5.5a.999.999 0 0 0 1.414 0l.5-.5c1.512-1.509 4.074-1.505 5.584-.002z"></path></svg>',
    };
    var P = class g {
        constructor() {
            this.listIcons = $;
        }
        static getInstance() {
            return g.instance;
        }
        static setInstance(t) {
            ((g.instance = t), (window.TA = t));
        }
        icons(t, e, r = "") {
            let i = r ? `class="${r}"` : "",
                a = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${e ? `style="fill: ${e}"` : ""} ${i}>`;
            return (this.listIcons?.[t] && `${a}${this.listIcons?.[t]}`) || "";
        }
        pushIcons(t) {
            t &&
                Object.entries(t).forEach(([e, r]) => {
                    this.listIcons[e] = r;
                });
        }
    };
    var A = window,
        w = class g extends P {
            static init() {
                let t = new g();
                P.setInstance(t);
            }
            getPlatform() {
                return "bagy";
            }
            isLoggedIn() {
                return !Array.isArray(A?.dooca?.customer);
            }
            isProductPage() {
                return A?.dooca?.template === "product";
            }
            getCurrentPage() {
                return A?.dooca?.template;
            }
            getProduct() {
                let t = A?.dooca?.product ?? {};
                return ((t.id_variant = t.color_id), t);
            }
            getProductId() {
                return String(A?.dooca?.product?.id || "");
            }
            getThemeCode() {
                return "";
            }
            async getBuyButton() {
                return await A.TA_wait_for_elm("#form-add-cart");
            }
            getProductForm() {
                return document.querySelector(
                    "#form-add-cart, form[name='form_add_cart']",
                );
            }
            getProductContainer() {
                return document.querySelector("#product-info,.product-info");
            }
            getProductProperties(t) {
                return {
                    stock: !t?.querySelector(".product-out-of-stock"),
                    gift: !t?.querySelector(".product-out-of-price"),
                };
            }
            findFirstMatchingElement(t, e = null) {
                for (let r of t) {
                    let i = e ? e.querySelector(r) : document.querySelector(r);
                    if (i && this.isElementVisible(i)) return i;
                }
                return null;
            }
            isElementVisible(t) {
                let e = window.getComputedStyle(t);
                return (
                    e.display !== "none" &&
                    e.visibility !== "hidden" &&
                    t.clientHeight > 0
                );
            }
            findCardPosition(t, e) {
                let r = ["figure"],
                    i = [".product-title"],
                    n = [".product-card-price"],
                    a = [
                        "#form-add-cart",
                        ".product-out-of-price",
                        ".product-out-of-stock",
                        ".product-card-action:has(.product-buy-button)",
                    ],
                    o = {
                        insideImage: ["afterbegin", "absolute"],
                        beforeImage: ["beforebegin", "relative"],
                        beforeTitle: ["beforebegin", "relative"],
                        afterPrice: ["afterend", "relative"],
                        afterBuy: ["afterend", "relative"],
                    },
                    c = {
                        insideImage: r,
                        beforeImage: r,
                        beforeTitle: i,
                        afterPrice: n,
                        afterBuy: a,
                    },
                    l = this.findFirstMatchingElement(c[t] || [], e),
                    s = o[t]?.[0] || "afterend",
                    u = o[t]?.[1] || "relative";
                return l
                    ? { container: l, insertPosition: s, stylePosition: u }
                    : { container: null, insertPosition: s, stylePosition: u };
            }
            findProductPosition(t, e = null) {
                let r = this.getProductId(),
                    i = [
                        ".product-gallery-main",
                        ".product-gallery.d-flex.d-lg-none,.product-gallery-mobile",
                        ".swcontainer",
                        ".product-gallery",
                    ],
                    n = [".product-title"],
                    a = [".product-action-price"],
                    o = [
                        "#form-add-cart",
                        ".product-price-request-btn",
                        ".product-request-btn",
                    ],
                    c = {
                        insideImage: ["afterbegin", "absolute"],
                        beforeImage: ["beforebegin", "relative"],
                        beforeTitle: ["beforebegin", "relative"],
                        afterPrice: ["afterend", "relative"],
                        afterBuy: ["afterend", "relative"],
                    },
                    l = {
                        insideImage: i,
                        beforeImage: i,
                        beforeTitle: n,
                        afterPrice: a,
                        afterBuy: o,
                    },
                    s = this.findFirstMatchingElement(l[t] || []),
                    u = c[t]?.[0] || "afterend",
                    d = c[t]?.[1] || "relative";
                return s
                    ? { container: s, insertPosition: u, stylePosition: d }
                    : (console.warn(
                        `Tagy: No matching element found for product ID ${r} at position ${t}.`,
                    ),
                        { container: null, insertPosition: u, stylePosition: d });
            }
            async apiRequest(t = "", e = {}, r = null) {
                if (!t) return;
                let { shop_id: i } = A.dooca ?? {},
                    n = `${A.TA_URL}${t}`;
                r &&
                    (r.append("id_store", String(i || "")),
                        r.append("platform", "nuvemshop"));
                let a = { id_store: String(i || ""), platform: "bagy", ...e };
                try {
                    let c = await (
                        await fetch(n, {
                            method: "POST",
                            body: r || JSON.stringify(a),
                            headers: r ? void 0 : { "Content-Type": "application/json" },
                        })
                    ).json();
                    if (!c.error) return c;
                } catch (o) {
                    return (
                        console.error("Request Error", o),
                        { error: "Erro ao realizar a requisi\xE7\xE3o." }
                    );
                }
            }
            findCardContainers(t = null, e = !1) {
                let i = document.querySelectorAll("[data-grid-id]"),
                    n = [],
                    a = t ? t.split(",") : [];
                if (!(!a.length && !e))
                    return (
                        i.forEach((o) => {
                            let { gridId: c } = o?.dataset,
                                [l] = c.substring(11)?.split("-")?.slice(-2),
                                s = o?.querySelector("figure") || null;
                            (!a.includes(String(l)) && !e) ||
                                n.push({ product: o, image: s, id_product: l });
                        }),
                        n
                    );
            }
            extractProductDetails(t = null, e = "card") {
                let r = (s) =>
                    new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                    }).format(Number(s)),
                    i = (s, u) => {
                        let d = s - u,
                            p = s > 0 ? ((d / s) * 100).toFixed(0) : "0";
                        return { discount: d, discountPercentage: p };
                    },
                    o =
                        e === "product"
                            ? (() => {
                                let s = A?.dooca?.base_url || "",
                                    u = this.getProduct(),
                                    d = u?.name || "",
                                    p = u?.image?.src || u?.images?.[0]?.src || "",
                                    _ = u?.price || 0,
                                    h = u?.price_compare || _,
                                    y = `${s}${u?.url ?? ""}`,
                                    I = u?.balance || 0;
                                return {
                                    name: d,
                                    image: p,
                                    price: h,
                                    promotional_price: _,
                                    handle: y,
                                    balance: I,
                                };
                            })()
                            : (() => {
                                let s = t?.dataset?.productName || "",
                                    u = t?.querySelector("figure img")?.src || "",
                                    d =
                                        t?.querySelector(
                                            ".product-card-price .discount, .product-card-price .price",
                                        )?.innerText || "",
                                    p =
                                        t?.querySelector(".product-card-price .price")
                                            ?.innerText || "",
                                    _ = t?.dataset?.productUrl || "";
                                return {
                                    name: s,
                                    image: u,
                                    price: d,
                                    promotional_price: p,
                                    handle: _,
                                    balance: null,
                                };
                            })(),
                    { discount: c, discountPercentage: l } = i(
                        this.cleanNumber(o.price),
                        this.cleanNumber(o.promotional_price),
                    );
                return (
                    isNaN(o.price) || (o.price = r(o.price)),
                    isNaN(o.promotional_price) ||
                    (o.promotional_price = r(o.promotional_price)),
                    { ...o, discount: r(c), discountPercentage: l }
                );
            }
            cleanNumber(t) {
                return typeof t == "number"
                    ? t
                    : Number(
                        String(t)
                            ?.replace(/[^\d.,-]/g, "")
                            ?.replace(/\./g, "")
                            ?.replace(",", "."),
                    );
            }
            async addToCart(t, e = 1, r, i) {
                let n = r?.querySelector(`span[data-tag="${i}"], img[data-tag="${i}"]`);
                if (!n) return (console.error("Tagy: Tag not found!"), !1);
                let a = n.cloneNode(!0),
                    o = this.getProductForm() || r?.closest("form");
                if (!o)
                    return (
                        console.error(
                            "Tagy: Formul\xE1rio de adi\xE7\xE3o ao carrinho n\xE3o encontrado.",
                        ),
                        !1
                    );
                let c = new FormData(o);
                (c.set("quantity", e.toString()),
                    c.delete("redirect"),
                    c.has("variation_id") || c.set("variation_id", t || ""));
                let l = (s = "", u = !0) => {
                    let d = () => {
                        (n.removeAttribute("disabled"), (n.innerHTML = a.innerHTML));
                    };
                    if (s) return ((n.innerText = s), u && setTimeout(d, 4e3));
                    d();
                };
                (n.setAttribute("disabled", "true"),
                    (n.innerHTML = '<div class="lds-dual-ring"></div>'));
                try {
                    if (
                        !(await fetch("/action/cart/add", { method: "POST", body: c })).ok
                    )
                        throw new Error("Erro ao adicionar produto ao carrinho.");
                    return (l("Adicionado ao carrinho!"), !0);
                } catch (s) {
                    return (
                        console.error(s),
                        alert("Ocorreu um erro ao tentar comprar o produto."),
                        l("Sem Estoque!", !1),
                        !1
                    );
                }
            }
            buyProduct(t = 1, e = null, r) {
                let i = this.getProductForm() || e?.closest("form");
                if (!i) {
                    console.error(
                        "Tagy: Formul\xE1rio de adi\xE7\xE3o ao carrinho n\xE3o encontrado.",
                    );
                    return;
                }
                let n = new FormData(i);
                (n.set("quantity", t.toString()),
                    n.has("variation_id") || n.set("variation_id", r || ""),
                    e && e.setAttribute("disabled", "true"),
                    fetch("/action/cart/add", { method: "POST", body: n })
                        .then((a) => {
                            if (!a.ok)
                                throw new Error("Erro ao adicionar produto ao carrinho.");
                            window.location.href = "/checkout";
                        })
                        .catch((a) => {
                            (console.error(a),
                                alert("Ocorreu um erro ao tentar comprar o produto."));
                        })
                        .finally(() => {
                            e && e.removeAttribute("disabled");
                        }));
            }
        };
    w.init();
    window.TA_list_icons = {
        "bx bx-heart":
            '<path d="M12 4.595a5.904 5.904 0 0 0-3.996-1.558 5.942 5.942 0 0 0-4.213 1.758c-2.353 2.363-2.352 6.059.002 8.412l7.332 7.332c.17.299.498.492.875.492a.99.99 0 0 0 .792-.409l7.415-7.415c2.354-2.354 2.354-6.049-.002-8.416a5.938 5.938 0 0 0-4.209-1.754A5.906 5.906 0 0 0 12 4.595zm6.791 1.61c1.563 1.571 1.564 4.025.002 5.588L12 18.586l-6.793-6.793c-1.562-1.563-1.561-4.017-.002-5.584.76-.756 1.754-1.172 2.799-1.172s2.035.416 2.789 1.17l.5.5a.999.999 0 0 0 1.414 0l.5-.5c1.512-1.509 4.074-1.505 5.584-.002z"></path></svg>',
        "bx bxs-truck":
            '<path d="M19.15 8a2 2 0 0 0-1.72-1H15V5a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v10a2 2 0 0 0 1 1.73 3.49 3.49 0 0 0 7 .27h3.1a3.48 3.48 0 0 0 6.9 0 2 2 0 0 0 2-2v-3a1.07 1.07 0 0 0-.14-.52zM15 9h2.43l1.8 3H15zM6.5 19A1.5 1.5 0 1 1 8 17.5 1.5 1.5 0 0 1 6.5 19zm10 0a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z"></path></svg>',
    };
    window.TA_icons = (g, t, e = "") => {
        let r = e ? `class="${e}"` : "",
            n = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${t ? `style="fill: ${t}"` : ""} ${r}>`,
            a = window.TA_list_icons;
        return (a?.[g] && `${n}${a?.[g]}`) || "";
    };
    window.TA_selector = (g, t = !0, e = null, r = null) => {
        let i = e instanceof Element ? e : document;
        if (!Array.isArray(g) || typeof g != "object") return null;
        let n = (a, o) => {
            let c = Array.isArray(g) ? o : a,
                l = i?.querySelector?.(c);
            if (!l) return null;
            let s = { container: l };
            return Array.isArray(g) && r
                ? { ...s, position: r }
                : typeof g == "object"
                    ? { ...s, position: o }
                    : s;
        };
        return t
            ? Object.entries(g)
                .map(([a, o]) => n(a, o))
                .filter(Boolean)
            : Object.entries(g).reduce((a, [o, c]) => a || n(o, c), null);
    };
    window.TA_wait_for_elm = (g) =>
        new Promise((t) => {
            new MutationObserver((r, i) => {
                let n = document.querySelector(g);
                n && (i.disconnect(), t(n));
            }).observe(document.body, { childList: !0, subtree: !0 });
        });
    var k = ["whatsapp", "openPage", "fastBuy", "addToCart", "openProduct"],
        R = {
            "bx bx-heart":
                '<path d="M12 4.595a5.904 5.904 0 0 0-3.996-1.558 5.942 5.942 0 0 0-4.213 1.758c-2.353 2.363-2.352 6.059.002 8.412l7.332 7.332c.17.299.498.492.875.492a.99.99 0 0 0 .792-.409l7.415-7.415c2.354-2.354 2.354-6.049-.002-8.416a5.938 5.938 0 0 0-4.209-1.754A5.906 5.906 0 0 0 12 4.595zm6.791 1.61c1.563 1.571 1.564 4.025.002 5.588L12 18.586l-6.793-6.793c-1.562-1.563-1.561-4.017-.002-5.584.76-.756 1.754-1.172 2.799-1.172s2.035.416 2.789 1.17l.5.5a.999.999 0 0 0 1.414 0l.5-.5c1.512-1.509 4.074-1.505 5.584-.002z"></path></svg>',
            "bx bx-gift":
                '<path d="M20 7h-1.209A4.92 4.92 0 0 0 19 5.5C19 3.57 17.43 2 15.5 2c-1.622 0-2.705 1.482-3.404 3.085C11.407 3.57 10.269 2 8.5 2 6.57 2 5 3.57 5 5.5c0 .596.079 1.089.209 1.5H4c-1.103 0-2 .897-2 2v2c0 1.103.897 2 2 2v7c0 1.103.897 2 2 2h12c1.103 0 2-.897 2-2v-7c1.103 0 2-.897 2-2V9c0-1.103-.897-2-2-2zm-4.5-3c.827 0 1.5.673 1.5 1.5C17 7 16.374 7 16 7h-2.478c.511-1.576 1.253-3 1.978-3zM7 5.5C7 4.673 7.673 4 8.5 4c.888 0 1.714 1.525 2.198 3H8c-.374 0-1 0-1-1.5zM4 9h7v2H4V9zm2 11v-7h5v7H6zm12 0h-5v-7h5v7zm-5-9V9.085L13.017 9H20l.001 2H13z"></path></svg>',
            "bx bxl-whatsapp":
                '<path fill-rule="evenodd" clip-rule="evenodd" d="M18.403 5.633A8.919 8.919 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.198 4.488L3 21.116l4.759-1.249a8.981 8.981 0 0 0 4.29 1.093h.004c4.947 0 8.975-4.027 8.977-8.977a8.926 8.926 0 0 0-2.627-6.35m-6.35 13.812h-.003a7.446 7.446 0 0 1-3.798-1.041l-.272-.162-2.824.741.753-2.753-.177-.282a7.448 7.448 0 0 1-1.141-3.971c.002-4.114 3.349-7.461 7.465-7.461a7.413 7.413 0 0 1 5.275 2.188 7.42 7.42 0 0 1 2.183 5.279c-.002 4.114-3.349 7.462-7.461 7.462m4.093-5.589c-.225-.113-1.327-.655-1.533-.73-.205-.075-.354-.112-.504.112s-.58.729-.711.879-.262.168-.486.056-.947-.349-1.804-1.113c-.667-.595-1.117-1.329-1.248-1.554s-.014-.346.099-.458c.101-.1.224-.262.336-.393.112-.131.149-.224.224-.374s.038-.281-.019-.393c-.056-.113-.505-1.217-.692-1.666-.181-.435-.366-.377-.504-.383a9.65 9.65 0 0 0-.429-.008.826.826 0 0 0-.599.28c-.206.225-.785.767-.785 1.871s.804 2.171.916 2.321c.112.15 1.582 2.415 3.832 3.387.536.231.954.369 1.279.473.537.171 1.026.146 1.413.089.431-.064 1.327-.542 1.514-1.066.187-.524.187-.973.131-1.067-.056-.094-.207-.151-.43-.263"></path></svg>',
            "bx bx-chat":
                '<path d="M5 18v3.766l1.515-.909L11.277 18H16c1.103 0 2-.897 2-2V8c0-1.103-.897-2-2-2H4c-1.103 0-2 .897-2 2v8c0 1.103.897 2 2 2h1zM4 8h12v8h-5.277L7 18.234V16H4V8z"></path><path d="M20 2H8c-1.103 0-2 .897-2 2h12c1.103 0 2 .897 2 2v8c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2z"></path></svg>',
            "bx bxl-instagram":
                '<path d="M11.999 7.377a4.623 4.623 0 1 0 0 9.248 4.623 4.623 0 0 0 0-9.248zm0 7.627a3.004 3.004 0 1 1 0-6.008 3.004 3.004 0 0 1 0 6.008z"></path><circle cx="16.806" cy="7.207" r="1.078"></circle><path d="M20.533 6.111A4.605 4.605 0 0 0 17.9 3.479a6.606 6.606 0 0 0-2.186-.42c-.963-.042-1.268-.054-3.71-.054s-2.755 0-3.71.054a6.554 6.554 0 0 0-2.184.42 4.6 4.6 0 0 0-2.633 2.632 6.585 6.585 0 0 0-.419 2.186c-.043.962-.056 1.267-.056 3.71 0 2.442 0 2.753.056 3.71.015.748.156 1.486.419 2.187a4.61 4.61 0 0 0 2.634 2.632 6.584 6.584 0 0 0 2.185.45c.963.042 1.268.055 3.71.055s2.755 0 3.71-.055a6.615 6.615 0 0 0 2.186-.419 4.613 4.613 0 0 0 2.633-2.633c.263-.7.404-1.438.419-2.186.043-.962.056-1.267.056-3.71s0-2.753-.056-3.71a6.581 6.581 0 0 0-.421-2.217zm-1.218 9.532a5.043 5.043 0 0 1-.311 1.688 2.987 2.987 0 0 1-1.712 1.711 4.985 4.985 0 0 1-1.67.311c-.95.044-1.218.055-3.654.055-2.438 0-2.687 0-3.655-.055a4.96 4.96 0 0 1-1.669-.311 2.985 2.985 0 0 1-1.719-1.711 5.08 5.08 0 0 1-.311-1.669c-.043-.95-.053-1.218-.053-3.654 0-2.437 0-2.686.053-3.655a5.038 5.038 0 0 1 .311-1.687c.305-.789.93-1.41 1.719-1.712a5.01 5.01 0 0 1 1.669-.311c.951-.043 1.218-.055 3.655-.055s2.687 0 3.654.055a4.96 4.96 0 0 1 1.67.311 2.991 2.991 0 0 1 1.712 1.712 5.08 5.08 0 0 1 .311 1.669c.043.951.054 1.218.054 3.655 0 2.436 0 2.698-.043 3.654h-.011z"></path></svg>',
            "bx bx-calendar-heart":
                '<path d="M8.648 14.711 11.997 18l3.35-3.289a2.129 2.129 0 0 0 0-3.069 2.225 2.225 0 0 0-3.126 0l-.224.219-.224-.219a2.224 2.224 0 0 0-3.125 0 2.129 2.129 0 0 0 0 3.069z"></path><path d="M19 4h-2V2h-2v2H9V2H7v2H5c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zm.002 16H5V8h14l.002 12z"></path></svg>',
            "bx bx-cart-add":
                '<circle cx="10.5" cy="19.5" r="1.5"></circle><circle cx="17.5" cy="19.5" r="1.5"></circle><path d="M13 13h2v-2.99h2.99v-2H15V5.03h-2v2.98h-2.99v2H13V13z"></path><path d="M10 17h8a1 1 0 0 0 .93-.64L21.76 9h-2.14l-2.31 6h-6.64L6.18 4.23A2 2 0 0 0 4.33 3H2v2h2.33l4.75 11.38A1 1 0 0 0 10 17z"></path></svg>',
            "bx bx-party":
                '<path d="M18 8.31c-.36-.41-.73-.82-1.12-1.21l-.29-.27.14-.12a3.15 3.15 0 0 0 .9-3.49A3.91 3.91 0 0 0 14 1v2a2 2 0 0 1 1.76 1c.17.4 0 .84-.47 1.31-.07.08-.15.13-.22.2-3-2.41-6.29-3.77-7.9-2.16a2.16 2.16 0 0 0-.41.59v.1l-.18.53-4.41 13.1A3.28 3.28 0 0 0 5.28 22a3.21 3.21 0 0 0 1-.17L20 17.28a1 1 0 0 0 .43-.31l.21-.18c1.43-1.44.51-4.21-1.41-6.9A6.63 6.63 0 0 1 23 9V7a8.44 8.44 0 0 0-5 1.31zM5.7 19.93a1.29 1.29 0 0 1-1.63-1.63l1.36-4.1a10.7 10.7 0 0 0 4.29 4.39zm7-2.33a8.87 8.87 0 0 1-6.3-6.29l1-3 .06.09c.11.22.25.45.39.68s.16.29.26.44.33.48.51.73.19.28.3.42.43.55.66.82l.29.35c.34.39.7.77 1.08 1.16s.68.64 1 1l.33.28.78.63.37.28c.28.2.55.4.83.58l.31.2c.36.22.72.43 1.07.61h.05zm6.51-2.23h-.06c-.69.38-3.56-.57-6.79-3.81-.34-.34-.66-.67-.95-1l-.29-.35-.53-.64-.29-.4c-.13-.19-.27-.37-.39-.55l-.26-.42-.29-.47c-.08-.14-.14-.27-.21-.4s-.15-.26-.21-.4a3.31 3.31 0 0 1-.14-.36c-.05-.13-.11-.26-.15-.38S8.6 6 8.57 5.88s-.05-.22-.07-.32a2.26 2.26 0 0 1 0-.26 1 1 0 0 1 0-.24l.11-.31c.36-.36 2.23 0 4.73 1.9A4.13 4.13 0 0 1 12 7v2a6.45 6.45 0 0 0 3-.94l.48.46c.42.42.81.85 1.18 1.28a5.32 5.32 0 0 0-.6 3.4l2-.39a3.57 3.57 0 0 1 0-1.12 11.3 11.3 0 0 1 .81 1.45c.56 1.32.52 2.06.34 2.23z"></path></svg>',
            "bx bx-show":
                ' <path d="M12 9a3.02 3.02 0 0 0-3 3c0 1.642 1.358 3 3 3 1.641 0 3-1.358 3-3 0-1.641-1.359-3-3-3z"></path><path d="M12 5c-7.633 0-9.927 6.617-9.948 6.684L1.946 12l.105.316C2.073 12.383 4.367 19 12 19s9.927-6.617 9.948-6.684l.106-.316-.105-.316C21.927 11.617 19.633 5 12 5zm0 12c-5.351 0-7.424-3.846-7.926-5C4.578 10.842 6.652 7 12 7c5.351 0 7.424 3.846 7.926 5-.504 1.158-2.578 5-7.926 5z"></path></svg>',
            "bx bx-store-alt":
                '<path d="M22 5c0-1.654-1.346-3-3-3H5C3.346 2 2 3.346 2 5v2.831c0 1.053.382 2.01 1 2.746V19c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2v-8.424c.618-.735 1-1.692 1-2.746V5zm-2 0v2.831c0 1.14-.849 2.112-1.891 2.167L18 10c-1.103 0-2-.897-2-2V4h3c.552 0 1 .449 1 1zM10 4h4v4c0 1.103-.897 2-2 2s-2-.897-2-2V4zM4 5c0-.551.448-1 1-1h3v4c0 1.103-.897 2-2 2l-.109-.003C4.849 9.943 4 8.971 4 7.831V5zm6 14v-3h4v3h-4zm6 0v-3c0-1.103-.897-2-2-2h-4c-1.103 0-2 .897-2 2v3H5v-7.131c.254.067.517.111.787.125A3.988 3.988 0 0 0 9 10.643c.733.832 1.807 1.357 3 1.357s2.267-.525 3-1.357a3.988 3.988 0 0 0 3.213 1.351c.271-.014.533-.058.787-.125V19h-3z"></path></svg>',
            "bx bxs-hot":
                '<path d="M16.5 8c0 1.5-.5 3.5-2.9 4.3.7-1.7.8-3.4.3-5-.7-2.1-3-3.7-4.6-4.6-.4-.3-1.1.1-1 .7 0 1.1-.3 2.7-2 4.4C4.1 10 3 12.3 3 14.5 3 17.4 5 21 9 21c-4-4-1-7.5-1-7.5.8 5.9 5 7.5 7 7.5 1.7 0 5-1.2 5-6.4 0-3.1-1.3-5.5-2.4-6.9-.3-.5-1-.2-1.1.3"></path></svg>',
            "bx bx-star":
                '<path d="m6.516 14.323-1.49 6.452a.998.998 0 0 0 1.529 1.057L12 18.202l5.445 3.63a1.001 1.001 0 0 0 1.517-1.106l-1.829-6.4 4.536-4.082a1 1 0 0 0-.59-1.74l-5.701-.454-2.467-5.461a.998.998 0 0 0-1.822 0L8.622 8.05l-5.701.453a1 1 0 0 0-.619 1.713l4.214 4.107zm2.853-4.326a.998.998 0 0 0 .832-.586L12 5.43l1.799 3.981a.998.998 0 0 0 .832.586l3.972.315-3.271 2.944c-.284.256-.397.65-.293 1.018l1.253 4.385-3.736-2.491a.995.995 0 0 0-1.109 0l-3.904 2.603 1.05-4.546a1 1 0 0 0-.276-.94l-3.038-2.962 4.09-.326z"></path></svg>',
            "bx bxs-star":
                '<path d="M21.947 9.179a1.001 1.001 0 0 0-.868-.676l-5.701-.453-2.467-5.461a.998.998 0 0 0-1.822-.001L8.622 8.05l-5.701.453a1 1 0 0 0-.619 1.713l4.213 4.107-1.49 6.452a1 1 0 0 0 1.53 1.057L12 18.202l5.445 3.63a1.001 1.001 0 0 0 1.517-1.106l-1.829-6.4 4.536-4.082c.297-.268.406-.686.278-1.065z"></path></svg>',
            "bx bxs-offer":
                '<path d="m20.749 12 1.104-1.908a1 1 0 0 0-.365-1.366l-1.91-1.104v-2.2a1 1 0 0 0-1-1h-2.199l-1.103-1.909a1.008 1.008 0 0 0-.607-.466.993.993 0 0 0-.759.1L12 3.251l-1.91-1.105a1 1 0 0 0-1.366.366L7.62 4.422H5.421a1 1 0 0 0-1 1v2.199l-1.91 1.104a.998.998 0 0 0-.365 1.367L3.25 12l-1.104 1.908a1.004 1.004 0 0 0 .364 1.367l1.91 1.104v2.199a1 1 0 0 0 1 1h2.2l1.104 1.91a1.01 1.01 0 0 0 .866.5c.174 0 .347-.046.501-.135l1.908-1.104 1.91 1.104a1.001 1.001 0 0 0 1.366-.365l1.103-1.91h2.199a1 1 0 0 0 1-1v-2.199l1.91-1.104a1 1 0 0 0 .365-1.367L20.749 12zM9.499 6.99a1.5 1.5 0 1 1-.001 3.001 1.5 1.5 0 0 1 .001-3.001zm.3 9.6-1.6-1.199 6-8 1.6 1.199-6 8zm4.7.4a1.5 1.5 0 1 1 .001-3.001 1.5 1.5 0 0 1-.001 3.001z"></path></svg>',
            "bx bx-paper-plane":
                '<path d="M20.56 3.34a1 1 0 0 0-1-.08l-17 8a1 1 0 0 0-.57.92 1 1 0 0 0 .6.9L8 15.45v6.72L13.84 18l4.76 2.08a.93.93 0 0 0 .4.09 1 1 0 0 0 .52-.15 1 1 0 0 0 .48-.79l1-15a1 1 0 0 0-.44-.89zM18.1 17.68l-5.27-2.31L16 9.17l-7.65 4.25-2.93-1.29 13.47-6.34z"></path></svg>',
            "bx bx-package":
                '<path d="M22 8a.76.76 0 0 0 0-.21v-.08a.77.77 0 0 0-.07-.16.35.35 0 0 0-.05-.08l-.1-.13-.08-.06-.12-.09-9-5a1 1 0 0 0-1 0l-9 5-.09.07-.11.08a.41.41 0 0 0-.07.11.39.39 0 0 0-.08.1.59.59 0 0 0-.06.14.3.3 0 0 0 0 .1A.76.76 0 0 0 2 8v8a1 1 0 0 0 .52.87l9 5a.75.75 0 0 0 .13.06h.1a1.06 1.06 0 0 0 .5 0h.1l.14-.06 9-5A1 1 0 0 0 22 16V8zm-10 3.87L5.06 8l2.76-1.52 6.83 3.9zm0-7.72L18.94 8 16.7 9.25 9.87 5.34zM4 9.7l7 3.92v5.68l-7-3.89zm9 9.6v-5.68l3-1.68V15l2-1v-3.18l2-1.11v5.7z"></path></svg>',
            "bx bxs-truck":
                '<path d="M19.15 8a2 2 0 0 0-1.72-1H15V5a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v10a2 2 0 0 0 1 1.73 3.49 3.49 0 0 0 7 .27h3.1a3.48 3.48 0 0 0 6.9 0 2 2 0 0 0 2-2v-3a1.07 1.07 0 0 0-.14-.52zM15 9h2.43l1.8 3H15zM6.5 19A1.5 1.5 0 1 1 8 17.5 1.5 1.5 0 0 1 6.5 19zm10 0a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z"></path></svg>',
        };
    var M = class {
        constructor(t) {
            this.tagsInstance = t;
            this.tags = [];
            this.tags = t.tags;
        }
        init() {
            this.tags?.length &&
                this.tags.forEach((t) => {
                    let {
                        data: e,
                        id_tag: r,
                        id_products: i,
                        is_global: n,
                        exibition: a,
                    } = t || {};
                    (a && a == "product") ||
                        this.cardInit({ data: e, id_tag: r, id_products: i, is_global: n });
                });
        }
        cron() {
            setInterval(() => this.init(), 1e3);
        }
        cardInit({ data: t, id_tag: e, id_products: r = "", is_global: i }) {
            if (!t) return;
            let { config: n } = t || {};
            if (
                (n.only === "authenticated" && !TA.isLoggedIn()) ||
                (n.only === "not_authenticated" && TA.isLoggedIn())
            )
                return;
            let a = TA.findCardContainers(r, !!i);
            a?.length && a.forEach((o) => this.renderCard(o, t, e));
        }
        getProductProperties(t) {
            if (!t) return [{ stock: 1 }];
            if (!t?.hasAttribute("data-variants")) {
                let a = t?.querySelector("[data-variants]");
                a && (t = a);
            }
            let { variants: e } = t?.dataset || {};
            if (e) return JSON.parse(String(e) || "{}");
            let r = ["esgotado", "esgotada"],
                i = t?.querySelectorAll(".label");
            return [
                {
                    stock: Array.from(i).some((a) => {
                        let o = r.some((s) =>
                            String(a?.textContent)?.toLowerCase()?.trim()?.includes(s),
                        ),
                            c = window.getComputedStyle(a)?.display;
                        return !c && o ? !0 : o && !(c === "none");
                    })
                        ? 0
                        : 1,
                },
            ];
        }
        hasVariables(t, e) {
            return e.some((r) => t?.includes(`{${r}}`));
        }
        renderCard(t, e, r) {
            let { id_product: i, product: n, image: a } = t || {},
                o = this.getProductProperties(n).some(({ stock: b }) => b != 0),
                {
                    config: c,
                    custom: { tag: l, container: s },
                } = e || {};
            if (
                (c.stock === "only_stock" && !o) ||
                (c.stock === "only_out_stock" && o)
            )
                return;
            let u = n?.getAttribute("data-tag");
            if (
                u?.includes(String(r)) ||
                (!["insideImage"].includes(s?.position) && !a)
            )
                return;
            let {
                container: d,
                insertPosition: p,
                stylePosition: _,
            } = TA.findCardPosition(s.position, n);
            if (!d) return;
            let h;
            h = this.tagsInstance.renderTag?.(c, n, String(r)) ?? "";
            if (!h) return;
            let y = `${s?.position}-${s?.justifyContent}-${s?.alignItems}`,
                I = u ? u.concat(`,${r}`) : String(r),
                m = n?.querySelector(`#TA_container[data-ref='${y}']`),
                x = m?.getAttribute("data-tag")?.concat(`,${r}`) || String(r);
            (m ||
                ((m = document.createElement("div")),
                    (m.id = "TA_container"),
                    m.setAttribute("data-ref", y),
                    m.setAttribute("data-pos", s?.position),
                    m.classList.add("TA--tag"),
                    n.setAttribute("data-tag", I),
                    _ && (m.style.position = _),
                    Object.entries(s).forEach(([b, f]) => {
                        f && m && (m.style[b] = f);
                    })),
                m.setAttribute("data-tag", x),
                this.hasVariables(c?.text, ["valor", "desconto_%", "desconto_R$"]) &&
                n?.setAttribute("data-TA-hide-native-discount", "true"));
            let v = { id_product: i, template: "card", id_tag: r };
            (s?.position === "insideImage" &&
                (s?.alignItems === "flex-end"
                    ? (m.style.top = "auto")
                    : s?.alignItems === "flex-start"
                        ? (m.style.bottom = "auto")
                        : s?.alignItems === "center" &&
                        ((m.style.top = "50%"),
                            (m.style.transform = "translateY(-50%)"),
                            (m.style.bottom = "auto"))),
                m.insertAdjacentElement("beforeend", h),
                (n.onclick = (b) => {
                    if (b?.target?.hasAttribute("data-talink"))
                        return b?.preventDefault();
                    let f = { ...v, type: "redirect", id_tags: I?.split(",") };
                    return this.tagsInstance.appendCount(f, n);
                }),
                (h.onclick = () => {
                    this.tagsInstance.tagAction(c, n, { ...v, is_converted: !0 });
                }));
            let H = Object.keys(l),
                q = ["borderWidth", "fontSize", "borderRadius"],
                V = ["width"];
            c.type === "image" &&
                ((h.style.width = `${l.width}px` || "100%"),
                    (h.style.height = `${l.height}px` || "100%"));
            let {
                top: N,
                right: O,
                bottom: j,
                left: B,
            } = l.margins || { top: 8, right: 8, bottom: 8, left: 8 };
            ((h.style.marginTop = `${N}px`),
                (h.style.marginRight = `${O}px`),
                (h.style.marginBottom = `${j}px`),
                (h.style.marginLeft = `${B}px`),
                Object.entries(l).forEach(([b, f]) => {
                    c.type == "image" ||
                        (b === "border" && H.includes("borderWidth")) ||
                        (f &&
                            (q.includes(b) && (f = `${parseInt(String(f))}px`),
                                V.includes(b) &&
                                !String(f)?.includes("px") &&
                                !String(f)?.includes("%") &&
                                (f = `${parseInt(String(f))}%`),
                                (h.style[b] = f)));
                }),
                d?.insertAdjacentElement(p || "afterbegin", m),
                n.setAttribute("data-tag", I),
                n
                    ?.querySelectorAll(".product-buy-button, a:not([href='#'])")
                    ?.forEach((b) => {
                        let { tagName: f } = b || {},
                            z = { ...v };
                        (f === "A" ? (v.type = "redirect") : (v.is_converted = !0),
                            (b.onclick = () => this.tagsInstance.appendCount(z, n)));
                    }));
        }
    };
    var S = class {
        constructor(t) {
            this.tagsInstance = t;
        }
        init() {
            let t = this.tagsInstance.tags;
            t?.length &&
                t.forEach((e) => {
                    e?.exibition !== "card" &&
                        this.productInit({
                            data: e.data,
                            id_tag: e.id_tag,
                            id_products: e.id_products,
                            is_global: e.is_global,
                        });
                });
        }
        shouldRenderTag(t, e) {
            return !(
                (t.only === "authenticated" && !TA.isLoggedIn()) ||
                (t.only === "not_authenticated" && TA.isLoggedIn()) ||
                (t.stock === "only_stock" && !e) ||
                (t.stock === "only_out_stock" && e)
            );
        }
        applyTagStyles(t, e, r) {
            let i = ["borderWidth", "fontSize"],
                n = ["width"];
            if (r.type === "image") {
                ((t.style.width = `${e.width}px` || "100%"),
                    (t.style.height = `${e.height}px` || "100%"));
                return;
            }
            let {
                top: a,
                right: o,
                bottom: c,
                left: l,
            } = e.margins || { top: 8, right: 8, bottom: 8, left: 8 };
            ((t.style.marginTop = `${a}px`),
                (t.style.marginRight = `${o}px`),
                (t.style.marginBottom = `${c}px`),
                (t.style.marginLeft = `${l}px`));
            for (let [s, u] of Object.entries(e)) {
                if (r.type === "image" || (s === "border" && "borderWidth" in e) || !u)
                    continue;
                let d = u;
                (i.includes(s) && (d = `${d}px`),
                    n.includes(s) &&
                    !String(d).includes("px") &&
                    !String(d).includes("%") &&
                    (d = `${d}%`),
                    (t.style[s] = d));
            }
        }
        createTagContainer(t, e, r, i, n, a) {
            let o = document.createElement("div");
            ((o.id = "TA_container"),
                o.setAttribute("data-ref", e),
                o.setAttribute("data-pos", r),
                o.classList.add("TA--tag"),
                o.setAttribute("data-tag", String(a)),
                n && (o.style.position = n));
            for (let [c, l] of Object.entries(i)) l && (o.style[c] = l);
            return o;
        }
        mergeTags(t, e) {
            let r = t.getAttribute("data-tag")?.split(",") || [],
                i = new Set(r);
            return (i.add(String(e)), Array.from(i).join(","));
        }
        hasVariables(t, e) {
            return e.some((r) => t?.includes(`{${r}}`));
        }
        productInit({ data: t, id_products: e = "", id_tag: r, is_global: i }) {
            let n = TA.getProductId() || "";
            if (!(e?.split(",") || []).includes(String(n)) && !i) return;
            let o = t?.config,
                c = t?.custom?.tag,
                l = t?.custom?.container,
                s = l?.position,
                u = l?.justifyContent,
                d = l?.alignItems,
                p = TA.getProductContainer();
            if (!p || p?.getAttribute("data-tag")?.includes(String(r))) return;
            let { stock: h } = TA.getProductProperties(p);
            if (!this.shouldRenderTag(o, h)) return;
            let {
                container: y,
                insertPosition: I,
                stylePosition: m,
            } = TA.findProductPosition(s, p);
            if (!y) return;
            if (!(y instanceof HTMLElement)) {
                console.warn("Tagy: Invalid TAG container:", y);
                return;
            }
            y.setAttribute("TA_data-theme", TA.getThemeCode());
            let x = `${s}-${u}-${d}`,
                T = p.querySelector(`#TA_container[data-ref='${x}']`),
                v = this.tagsInstance.renderTag?.(o, p, String(r));
            if (!v) return;
            (T || (T = this.createTagContainer(p, x, s, l, m, r)),
                s === "insideImage" &&
                (d === "flex-end"
                    ? (T.style.top = "auto")
                    : d === "flex-start"
                        ? (T.style.bottom = "auto")
                        : d === "center" &&
                        ((T.style.top = "50%"),
                            (T.style.transform = "translateY(-50%)"),
                            (T.style.bottom = "auto"))),
                T.insertAdjacentElement("beforeend", v),
                p.setAttribute("data-tag", this.mergeTags(p, r)),
                this.hasVariables(o?.text, ["valor", "desconto_%", "desconto_R$"]) &&
                p?.setAttribute("data-TA-hide-native-discount", "true"),
                this.applyTagStyles(v, c, o),
                v.addEventListener("click", () => {
                    this.tagsInstance.tagAction(o, p, {
                        id_product: n,
                        template: "product",
                        id_tag: r,
                    });
                }),
                y.insertAdjacentElement(I, T));
        }
    };
    var L = "TA_toasts",
        E = class {
            constructor() {
                this.init();
            }
            init() {
                if (document.getElementById(L)) return;
                let t = document.createElement("div");
                ((t.id = L), t.classList.add(L), document.body.appendChild(t));
            }
            drawToast(t, e = null) {
                let r = document.getElementById(L);
                r &&
                    (e ||
                        ((e = document.createElement("div")),
                            (e.innerHTML = `<p>${t}</p>`)),
                        r.appendChild(e),
                        setTimeout(() => {
                            (e.classList.add("slide-in"),
                                setTimeout(() => {
                                    (e.classList.add("slide-out"),
                                        setTimeout(() => e.remove(), 500));
                                }, 4e3));
                        }, 100));
            }
        };
    var C = class {
        constructor() {
            this.tags = [];
        }
        async init() {
            (await this.loadTags(),
                this.tags?.length &&
                ((this.toastManager = new E()),
                    this.loadIcons(),
                    this.cardsInit(),
                    this.productsInit()));
        }
        async loadTags() {
            this.tags = await TA.apiRequest("tags", {
                id_product: TA.getProductId(),
            });
        }
        cardsInit() {
            ((this.cardImpl = new M(this)),
                this.cardImpl.init(),
                this.cardImpl.cron());
        }
        productsInit() {
            ((this.productImpl = new S(this)), this.productImpl.init());
        }
        loadIcons() {
            Object.entries(R).forEach(([t, e]) => {
                TA.pushIcons({ [t]: e });
            });
        }
        renderTag(t, e, r) {
            let {
                type: i,
                text: n,
                image: a,
                action: o,
                title: c,
                icon: l,
                fill: s,
            } = t || {},
                u = (p) => (
                    (p = this.replaceVariables(p, e)),
                    (p = this.boldText(p)),
                    p
                );
            return {
                text: this.createElement("span", { textContent: u(n) }, o, r),
                image: this.createElement(
                    "img",
                    { src: a, alt: c, loading: "lazy" },
                    o,
                    r,
                ),
                icon: this.createElement(
                    "span",
                    { innerHTML: u(TA.icons(l || "", s || "")) },
                    o,
                    r,
                ),
                text_icon: this.createElement(
                    "span",
                    { innerHTML: u(TA.icons(l || "", s || "") + n) },
                    o,
                    r,
                ),
            }?.[i];
        }
        createElement(t, e = {}, r = "none", i) {
            let n = document.createElement(t),
                a = { "data-istag": !0 };
            if (
                (k?.includes(r) && (a["data-talink"] = !0),
                    i && (a["data-tag"] = i),
                    Object.entries(a).forEach(([o, c]) => n?.setAttribute(o, c)),
                    Object.entries(e).forEach(([o, c]) => (n[o] = c)),
                    t === "img" && n.src)
            ) {
                let o = n.src;
                Object.defineProperty(n, "src", { get: () => o, set: () => { } });
                let c = n.setAttribute.bind(n);
                n.setAttribute = (l, s) => (l === "src" && s !== o ? void 0 : c(l, s));
            }
            return n;
        }
        boldText(t) {
            return t
                ?.split("*")
                ?.reduce((e, r, i) => e + (i % 2 === 0 ? r : `<b>${r}</b>`), "");
        }
        replaceVariables(t, e = null) {
            let {
                price: r,
                promotional_price: i,
                balance: n,
                discount: a,
                discountPercentage: o,
            } = TA.extractProductDetails(
                e,
                TA.getCurrentPage() === "product" ? "product" : "card",
            );
            return (
                (n = n == 0 ? "Sem estoque" : (n ?? "Ilimitado")),
                (t = t?.replace(/{desconto_R\$}/g, `-${a}`)),
                (t = t?.replace(/{desconto_%}/g, `${o}%`)),
                (t = t?.replace(/{valor}/g, `${o}%`)),
                (t = t?.replace(/{preço_promocional}/g, i)),
                (t = t?.replace(/{preço_total}/g, r)),
                (t = t?.replace(/{quantidade}/g, n)),
                t
            );
        }
        openWhatsappAction(t, e = null, r = {}) {
            let i = e?.querySelector(
                `[data-store="product-item-info-${r.id_product}"] a`,
            ),
                { template: n } = r || {},
                a = TA.extractProductDetails(e, n),
                o = a?.name || i?.title || "",
                c = a?.handle || i?.href || "",
                l = "https://api.whatsapp.com",
                u = `${t?.action_phone_message || "Gostaria de comprar o produto:"} *${o}* (${c})`,
                d = t?.action_phone || "";
            (d && ((d = d.replace(/\D/g, "")), d.length <= 11 && (d = `55${d}`)),
                window.open(`${l}/send?phone=${d}&text=${u}`, "_blank"));
        }
        openTabAction({ action_url: t }) {
            t && window.open(t, "_blank");
        }
        fastBuyAction(t, e = null, r = {}) {
            TA.buyProduct(1, null, r.id_product);
        }
        async addToCartAction(t, e, r = {}) {
            (await TA.addToCart(r.id_product || "", 1, e, r.id_tag || 0)) &&
                t?.type === "image" &&
                this.toastManager?.drawToast("Produto adicionado ao carrinho!");
        }
        openProductAction(t, e, r = {}) {
            if (TA.isProductPage()) return;
            let { href: i } = e?.querySelector("a") || {};
            i && (window.location.href = i);
        }
        async tagAction(t, e = null, r = {}) {
            let { action: i } = t ?? {},
                n = {
                    whatsapp: this.openWhatsappAction.bind(this),
                    openPage: this.openTabAction.bind(this),
                    fastBuy: this.fastBuyAction.bind(this),
                    addToCart: this.addToCartAction.bind(this),
                    openProduct: this.openProductAction.bind(this),
                };
            ((r.id_tags = [r.id_tag]),
                (r.id_product = String(e?.dataset?.productId || TA.getProductId())),
                TA.getPlatform() === "bagy" &&
                (r.id_product = String(
                    e?.dataset?.productVariationId || TA.getProductId(),
                )),
                i != "none" && i && i in n && (n[i](t, e, r), (r.is_converted = !0)),
                !(r.template === "card" && i === "none") && this.appendCount(r, e));
        }
        async appendCount(t, e = null) {
            let r = TA.getProductId() || "",
                i = t?.type ?? null,
                n =
                    e?.querySelector("[data-tag]")?.dataset?.tag ||
                    e?.getAttribute("data-tag"),
                a = t?.id_product ?? r,
                {
                    name: o,
                    price: c,
                    image: l,
                } = TA.extractProductDetails(e, t?.template),
                s = t?.origin ?? window?.location?.pathname;
            ((t.name = o), (t.price = c), (t.image = l));
            let u = t?.id_tags ?? (n?.split(",") || []);
            if (!u?.length) return;
            let d = {
                origin: s,
                id_tags: u,
                id_product: String(a),
                value: c ?? 0,
                params: t,
                is_converted: t?.is_converted ?? !1,
            };
            if (i === "redirect") {
                localStorage.TA_report = JSON.stringify(d);
                return;
            }
            await TA.apiRequest("count", d);
        }
    };
    new C().init();
})();