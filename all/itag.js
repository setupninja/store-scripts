(() => {
    "use strict";

    const badgeRenderer = (() => {
        const alignments = ["flex-start", "center", "flex-end"];
        const pixels = ["width", "height", "borderRadius", "fontSize"];
        const plain = [
            "opacity", "color", "fontFamily", "fontWeight",
            "fontStyle", "textAlign", "textDecoration", "textTransform", "lineHeight",
        ];

        function applyBadge(element, style = {}) {
            if (!style) return;
            for (const key of pixels) {
                if (style[key] == null) continue;
                element.style[key] = (key === "width" || key === "height") && Number(style[key]) === 0
                    ? "auto" : `${style[key]}px`;
            }
            for (const key of plain) {
                if (style[key] != null) element.style[key] = style[key];
            }
            const stroke = style.borderType === "outline" ? "outline" : "border";
            if (style.borderStyle != null) element.style[`${stroke}Style`] = style.borderStyle;
            if (style.borderWidth != null) element.style[`${stroke}Width`] = `${style.borderWidth}px`;
            if (style.borderColor != null) element.style[`${stroke}Color`] = style.borderColor;
            if (stroke === "outline" && style.borderGrowth === "inside") {
                const width = style.borderWidth ?? 3;
                element.style.outlineWidth = `${width}px`;
                element.style.outlineOffset = `${-width}px`;
            } else if (stroke === "border" && style.borderGrowth) {
                element.style.boxSizing = style.borderGrowth === "inside" ? "border-box" : "content-box";
            }
            const gradient = style.backgroundGradient;
            const color = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
            if (gradient && color.test(gradient.startColor) && color.test(gradient.endColor)) {
                const angle = Number(gradient.angle ?? 90);
                if (Number.isFinite(angle) && angle >= 0 && angle <= 360) {
                    element.style.background = `linear-gradient(${angle}deg, ${gradient.startColor}, ${gradient.endColor})`;
                }
            } else if (style.backgroundColor) {
                element.style.background = style.backgroundColor;
            }
            if (style.margins) {
                for (const side of ["top", "right", "bottom", "left"]) {
                    if (style.margins[side] != null) element.style.setProperty(`margin-${side}`, `${style.margins[side]}px`);
                }
            }
        }

        function hasAlignment(style) {
            return alignments.includes(style?.alignItems) || alignments.includes(style?.justifyContent);
        }

        const appearanceProperty = /^(?:color|opacity|background(?:-(?:color|image|size|position(?:-[xy])?|repeat|attachment|origin|clip))?|border(?:-(?:color|style|width|radius|(?:top|right|bottom|left)(?:-(?:color|style|width))?|(?:top|bottom)-(?:left|right)-radius))?|font(?:-(?:family|size|style|weight|variant|stretch))?|(?:min-|max-)?(?:width|height)|(?:margin|padding)(?:-(?:top|right|bottom|left))?|text-(?:align|decoration(?:-(?:color|line|style|thickness))?|shadow|transform)|box-shadow|letter-spacing|line-height|white-space|word-spacing)$/;
        const appearanceFunctions = new Set([
            "rgb", "rgba", "hsl", "hsla", "hwb", "lab", "lch", "oklab", "oklch", "color", "color-mix",
            "linear-gradient", "radial-gradient", "repeating-linear-gradient", "repeating-radial-gradient",
            "calc", "min", "max", "clamp",
        ]);

        const customDeclarations = new Map();

        function parseCustomCSS(css) {
            const declarations = document.createElement("span").style;
            declarations.cssText = css;
            const approved = [];
            for (let index = 0; index < declarations.length; index += 1) {
                const property = declarations.item(index);
                if (!appearanceProperty.test(property) || declarations.getPropertyPriority(property)) continue;
                const value = declarations.getPropertyValue(property);
                if (value.includes("\\")) continue;
                const functions = value.matchAll(/([a-z-][a-z0-9-]*)\(/gi);
                if ([...functions].some(([, name]) => !appearanceFunctions.has(name.toLowerCase()))) continue;
                approved.push([property, value]);
            }
            const resetBackground = approved.some(([property]) => property === "background-color") &&
                !approved.some(([property]) => property === "background-image" || property === "background");
            return { approved, resetBackground };
        }

        function applyCustomCSS(element, css) {
            if (typeof css !== "string" || !css) return;
            let parsed = customDeclarations.get(css);
            if (!parsed) {
                parsed = parseCustomCSS(css);
                customDeclarations.set(css, parsed);
            }
            const { approved, resetBackground } = parsed;
            if (resetBackground) element.style.backgroundImage = "none";
            for (const [property, value] of approved) element.style.setProperty(property, value);
        }

        const responsiveState = new WeakMap();

        function applyResponsiveCSS(element, rules, width) {
            if (!rules?.length) return;
            const matched = rules.filter((rule) =>
                (rule.operator === "gt" && width > rule.width)
                || (rule.operator === "lt" && width < rule.width)
                || (rule.operator === "eq" && width === rule.width));
            const current = responsiveState.get(element);
            if (!current && !matched.length) return;
            if (current && current.matched.length === matched.length
                && matched.every((rule, index) => rule === current.matched[index])) return;
            const base = current?.base ?? element.style.cssText;
            if (current) element.style.cssText = base;
            for (const { css } of matched) applyCustomCSS(element, css);
            responsiveState.set(element, { base, matched });
        }

        const svgNamespace = "http://www.w3.org/2000/svg";
        const svgElements = new Set(["svg", "g", "path", "circle", "ellipse", "rect", "line", "polyline", "polygon", "title", "desc"]);
        const svgAttributes = new Set([
            "viewBox", "width", "height", "x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry",
            "d", "points", "fill", "stroke", "fill-opacity", "stroke-opacity", "stroke-width",
            "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-dasharray", "stroke-dashoffset",
            "fill-rule", "clip-rule", "opacity", "transform", "vector-effect", "preserveAspectRatio",
        ]);
        
        const svgPaint = /^(?:#[0-9a-f]{3,8}|[a-z]+|rgba?\([0-9.,% +/\-]+\))$/i;

        function inlineIcon(source) {
            if (/<!\s*(?:DOCTYPE|ENTITY)/i.test(source)) return null;
            const svg = source.replace(
                'd="M12 2c1 5 5 6 5 10 1-1 1.5-2 2-3 1 2 2 4 2 6a9 9 0 0 1-18 0c0-4 2-6 5-9 0 2 1 3 2 4 1-2 2-5 2-8Z"',
                'd="M12 4c.8 3.6 4.2 5.3 4.2 8.1.9-.5 1.6-1.4 1.9-2.4a7 7 0 0 1 .9 3.8 7 7 0 1 1-14 0c0-2.3 1.3-4.5 3-6.1.1 1.3.6 2.3 1.4 3 .3-2.3 1.4-4.8 2.6-6.4Z"',
            );
            const parsed = new DOMParser().parseFromString(svg, "image/svg+xml");
            const root = parsed.documentElement;
            if (root.localName !== "svg") return null;
            const nodes = [root, ...root.querySelectorAll("*")];
            if (nodes.length > 150 || nodes.some((node) => !svgElements.has(node.localName) ||
                (node.namespaceURI && node.namespaceURI !== svgNamespace))) return null;
            const clones = new Map();
            for (const node of nodes) {
                const clean = document.createElementNS(svgNamespace, node.localName);
                for (const { name, value } of node.attributes) {
                    if (!svgAttributes.has(name) || (["fill", "stroke"].includes(name) && !svgPaint.test(value.trim()))) continue;
                    clean.setAttribute(name, value);
                }
                if (node.localName === "title" || node.localName === "desc") clean.textContent = node.textContent;
                clones.set(node, clean);
                clones.get(node.parentElement)?.append(clean);
            }
            const icon = clones.get(root);
            if (!icon.hasAttribute("viewBox")) {
                const width = Number.parseFloat(icon.getAttribute("width"));
                const height = Number.parseFloat(icon.getAttribute("height"));
                if (width > 0 && height > 0) icon.setAttribute("viewBox", `0 0 ${width} ${height}`);
            }
            return icon;
        }

        function imageURL(source) {
            if (typeof source !== "string" || !/^https:\/\//i.test(source)) return null;
            if (/[\s\\\u0000-\u001f\u007f]/.test(source)) return null;
            try {
                const url = new URL(source);
                if (url.protocol !== "https:" || url.username || url.password ||
                    !url.hostname.includes(".") || /(?:^|\.)(?:localhost|local)\.?$/i.test(url.hostname) ||
                    /^\d+(?:\.\d+){3}$/.test(url.hostname) || url.port === "0") return null;
                return url.href;
            } catch {
                return null;
            }
        }

        function hostedImage(source, text = "") {
            const url = imageURL(source);
            if (!url) return null;
            const image = document.createElement("img");
            image.alt = text;
            image.referrerPolicy = "no-referrer";
            image.decoding = "async";
            image.src = url;
            return image;
        }

        function isolateTagImage(image) {
            const host = document.createElement("span");
            const shadow = host.attachShadow({ mode: "open" });
            image.style.cssText = "display:block;width:100%;height:100%;object-fit:contain;border-radius:inherit";
            shadow.append(image);
            return host;
        }

        function applyContent(badge, text, imageUrl) {
            const image = hostedImage(imageUrl, text);
            if (!image) {
                badge.textContent = text;
                return;
            }
            const host = isolateTagImage(image);
            host.className = "product-tag-image";
            badge.classList.add("product-tag--image");
            badge.replaceChildren(host);
        }

        const svgIcons = new Map();

        function applyIconAppearance(badge, icon, settings) {
            if (Number.isFinite(settings.size)) {
                icon.style.width = icon.style.height = `${settings.size}px`;
            }
            if (Number.isFinite(settings.opacity)) icon.style.opacity = String(settings.opacity / 100);
            if (Number.isFinite(settings.gap)) badge.style.gap = `${settings.gap}px`;
            if (icon.localName !== "svg") return;
            if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(settings.color ?? "")) {
                icon.style.color = settings.color;
                if (!icon.hasAttribute("fill")) icon.setAttribute("fill", "currentColor");
                for (const shape of [icon, ...icon.querySelectorAll("[fill], [stroke]")]) {
                    for (const paint of ["fill", "stroke"]) {
                        const value = shape.getAttribute(paint)?.trim().toLowerCase();
                        if (value && value !== "none" && value !== "transparent") shape.setAttribute(paint, "currentColor");
                    }
                }
            }
            if (!Number.isFinite(settings.strokeWeight)) return;

            for (const shape of [icon, ...icon.querySelectorAll("[stroke-width]")]) {
                const width = (shape.getAttribute("stroke-width") ?? "1").trim();
                const match = /^(\d+(?:\.\d*)?|\.\d+)(px|%)?$/i.exec(width);
                if (match) {
                    shape.setAttribute("stroke-width", `${Number(match[1]) * settings.strokeWeight / 100}${match[2] ?? ""}`);
                }
            }
        }

        function applyIcon(badge, settings) {
            const source = settings?.source?.trim();
            if (!source || source.length > 6000) return;
            let artwork;
            if (source.startsWith("<")) {
                if (!svgIcons.has(source)) svgIcons.set(source, inlineIcon(source));
                artwork = svgIcons.get(source)?.cloneNode(true);
            } else {
                artwork = hostedImage(source);
            }
            if (!artwork) return;
            const icon = artwork.localName === "img" ? isolateTagImage(artwork) : artwork;
            if (icon !== artwork) artwork.addEventListener("error", () => icon.remove(), { once: true });
            const position = ["left", "right", "top", "bottom"].includes(settings.position) ? settings.position : "left";
            const content = document.createElement("span");
            content.className = "product-tag-content";
            content.append(...badge.childNodes);
            icon.classList.add("product-tag-icon");
            icon.setAttribute("aria-hidden", "true");
            applyIconAppearance(badge, icon, settings);
            badge.classList.add("has-icon");
            badge.dataset.iconPosition = position;
            badge.replaceChildren(...(["right", "bottom"].includes(position) ? [content, icon] : [icon, content]));
        }

        function place(element, target, style, onImage) {
            if (!hasAlignment(style)) {
                target.append(element);
                return;
            }
            const vertical = alignments.includes(style.alignItems) ? style.alignItems : "flex-start";
            const horizontal = alignments.includes(style.justifyContent) ? style.justifyContent : "flex-start";
            const slot = onImage ? vertical : `${vertical}:${horizontal}`;
            let layer = [...target.children].find((child) => child.dataset.tagSlot === slot);
            if (!layer) {
                layer = document.createElement("div");
                layer.className = `tag-style-layer${onImage ? " tag-style-overlay" : ""}`;
                layer.dataset.tagSlot = slot;
                layer.style.alignItems = vertical;
                target.append(layer);
            }
            layer.append(element);
            layer.style.justifyContent = onImage && layer.childElementCount > 1 ? "space-between" : horizontal;
            if (onImage) element.style.order = alignments.indexOf(horizontal);
        }

        return { applyBadge, applyContent, applyCustomCSS, applyIcon, applyResponsiveCSS, hasAlignment, imageURL, place };
    })();

    const tagCondition = (() => {
        const maxLength = 1000;
        const comparisons = {
            "==": (left, right) => left === right,
            "===": (left, right) => left === right,
            "!=": (left, right) => left !== right,
            "!==": (left, right) => left !== right,
            ">": (left, right) => left > right,
            ">=": (left, right) => left >= right,
            "<": (left, right) => left < right,
            "<=": (left, right) => left <= right,
        };
        const escapes = { n: "\n", r: "\r", t: "\t" };

        function compile(source) {
            if (typeof source !== "string" || source.length > maxLength) {
                throw new SyntaxError(`Use uma expressão de até ${maxLength} caracteres.`);
            }
            source = source.trim();
            const tokenPattern = /\s*(?:(-?(?:\d+(?:\.\d+)?|\.\d+))|("(?:[^"\\\r\n]|\\["'\\nrt])*"|'(?:[^'\\\r\n]|\\["'\\nrt])*')|([a-zA-Z_][a-zA-Z_0-9]*)|(===|!==|==|!=|>=|<=|&&|\|\||[<>!.()]))/y;
            let offset = 0;
            let token;

            function fail(message) {
                throw new SyntaxError(`${message} (posição ${offset + 1}).`);
            }

            function next() {
                if (offset === source.length) {
                    token = null;
                    return;
                }
                tokenPattern.lastIndex = offset;
                token = tokenPattern.exec(source);
                if (!token) fail("Símbolo inválido");
                offset = tokenPattern.lastIndex;
            }

            function take(...values) {
                const value = token?.[3] ?? token?.[4];
                if (!values.includes(value)) return null;
                next();
                return value;
            }

            function expect(value) {
                if (!take(value)) fail(`Esperava "${value}"`);
            }

            function readValue() {
                if (take("product")) {
                    expect(".");
                    const field = take("name", "price", "categories");
                    if (!field) fail("Use product.name, product.price ou product.categories");
                    const type = field === "categories" ? "categories" : field === "name" ? "string" : "number";
                    return { type, read: (product) => product[field] };
                }
                if (token?.[1]) {
                    const value = Number(token[1]);
                    if (!Number.isFinite(value)) fail("Número fora do intervalo");
                    next();
                    return { literal: value, type: "number", read: () => value };
                }
                if (token?.[2]) {
                    const value = token[2].slice(1, -1).replace(/\\(["'\\nrt])/g, (_, char) => escapes[char] ?? char);
                    next();
                    return { type: "string", read: () => value };
                }
                fail("Esperava um valor, product.name ou product.price");
            }

            function predicate() {
                const left = readValue();
                if (take(".")) {
                    expect("includes");
                    expect("(");
                    const right = readValue();
                    expect(")");
                    if (left.type === "categories") {
                        const id = right.literal;
                        if (right.type !== "number" || !Number.isSafeInteger(id) || id < 1) fail("Informe um ID de categoria válido");
                        return (product) => product.categories?.has(String(id)) ?? null;
                    }
                    if (left.type !== "string" || right.type !== "string") fail("includes() compara textos");
                    return (product) => {
                        const text = left.read(product);
                        const fragment = right.read(product);
                        return text == null || fragment == null ? null : text.toLowerCase().includes(fragment.toLowerCase());
                    };
                }
                const operator = take(...Object.keys(comparisons));
                if (!operator) fail("Esperava um operador de comparação");
                const right = readValue();
                if (left.type === "categories" || right.type === "categories") fail("Use product.categories.includes(id)");
                if (left.type !== right.type) fail("Compare valores do mesmo tipo");
                const compare = comparisons[operator];
                return (product) => {
                    const first = left.read(product);
                    const second = right.read(product);
                    return first == null || second == null ? null : compare(first, second);
                };
            }

            function unary() {
                if (take("not", "!")) {
                    const operand = unary();
                    return (product) => {
                        const value = operand(product);
                        return value === null ? null : !value;
                    };
                }
                if (!take("(")) return predicate();
                const grouped = disjunction();
                expect(")");
                return grouped;
            }

            function conjunction() {
                const operands = [unary()];
                while (take("and", "&&")) operands.push(unary());
                return (product) => {
                    let result = true;
                    for (const operand of operands) {
                        const value = operand(product);
                        if (value === false) return false;
                        if (value === null) result = null;
                    }
                    return result;
                };
            }

            function disjunction() {
                const operands = [conjunction()];
                while (take("or", "||")) operands.push(conjunction());
                return (product) => {
                    let result = false;
                    for (const operand of operands) {
                        const value = operand(product);
                        if (value === true) return true;
                        if (value === null) result = null;
                    }
                    return result;
                };
            }

            next();
            const evaluate = disjunction();
            if (token) fail("Esperava o fim da expressão");
            return (product) => evaluate(product) === true;
        }

        return { compile };
    })();

    const api = "https://itag.setupninjainfo.com.br/tags";
    const tagCacheTTL = 3 * 60 * 60 * 1000;
    const cardSelector = "[data-grid-id], :is(.product-card, .js-product-container):is([data-product-id], [data-category-id])";
    const dev = new URLSearchParams(window.location.search).get("dev") === "true";
    const diagnostics = dev ? { state: "starting", endpoint: api, origin: window.location.origin } : null;
    if (diagnostics) window.ITAGStorefront = diagnostics;
    const gallerySelector = ".product-gallery, .product-gallery-main, .product-gallery-mobile, .swcontainer";
    const cartButton = ".product-buy-button, #form-add-cart button[type=submit], form[name=form_add_cart] button[type=submit]";
    const tagPositions = new Set(["top_left", "top_right", "bottom_left", "bottom_right", "center"]);
    const groups = new WeakMap();
    const responsiveGroups = new Set();
    const renderedCards = new Map();
    let viewportWidth;
    let productGalleries = new Set();
    let productTitleTarget;
    const styles = `
        @font-face {
            font-family: Inter; src: local("Inter"), url("${new URL("/static/woff2/inter.woff2", api).href}") format("woff2");
            font-style: normal; font-weight: 400 700; font-display: swap;
        }
        .itag-image-host { position: relative; }
        .itag-group { display: flex; flex-wrap: wrap; gap: 3px; }
        .itag-group:not(.itag-overlay) { width: 100%; }
        .itag-group.itag-card:not(.itag-overlay) {
            box-sizing: border-box; flex-shrink: 0;
            align-content: flex-start; align-items: flex-start;
        }
        .itag-product-title .product-tag:not(.has-icon, .product-tag--image) { align-content: center; }
        .itag-group:not(.itag-overlay) .product-tag {
            flex: 1 1 auto; min-width: 0; white-space: nowrap;
            overflow: hidden; text-overflow: ellipsis;
        }
        .itag-group:not(.itag-overlay) .product-tag-content {
            min-width: 0; overflow: hidden; text-overflow: ellipsis;
        }
        .itag-group.itag-overlay { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
        .itag-group .tag-style-layer { display: flex; flex-wrap: wrap; gap: 6px; width: 100%; }
        .itag-group .tag-style-overlay { position: absolute; inset: 8px; width: auto; pointer-events: none; }
        .itag-group .itag-slot { position: absolute; display: flex; flex-direction: column; gap: 4px; max-width: calc(100% - 16px); }
        .itag-card .itag-slot { flex-flow: row wrap; align-items: center; width: calc(100% - 16px); }
        .itag-slot[data-position^="top"] { top: 8px; }
        .itag-slot[data-position^="bottom"] { bottom: 8px; }
        .itag-slot[data-position$="left"] { left: 8px; align-items: flex-start; }
        .itag-slot[data-position$="right"] { right: 8px; align-items: flex-end; }
        .itag-card .itag-slot[data-position$="right"] { justify-content: flex-end; }
        .itag-slot[data-position="center"] { top: 50%; left: 50%; justify-content: center; transform: translate(-50%, -50%); }
        .itag-group .product-tag {
            box-sizing: border-box; display: inline-block; max-width: 100%; padding: 6px 10px;
            border: 0; border-radius: 4px; background: #ff6a00; color: #fff;
            font-family: Inter, sans-serif; font-size: 11px; font-weight: 800; line-height: 1.3; text-align: center; overflow-wrap: anywhere;
        }
        .itag-group :is(a, button).product-tag { pointer-events: auto; cursor: pointer; text-decoration: none; }
        .itag-group .product-tag.product-tag--promotional { flex: 0 0 100%; }
        .itag-group .product-tag:focus-visible { outline: 2px solid currentColor !important; outline-offset: 2px !important; }
        .itag-group .product-tag.has-icon { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
        .itag-group .product-tag:is([data-icon-position="top"], [data-icon-position="bottom"]) { flex-direction: column; }
        .itag-group .product-tag.has-icon > :is(.product-tag-icon, .product-tag-content) {
            display: block; align-self: center; margin: 0;
        }
        .itag-group .product-tag.has-icon > .product-tag-content { font: inherit; }
        .itag-group .product-tag.has-icon > .product-tag-icon {
            flex: none; font-size: inherit; width: 1.25em; height: 1.25em; object-fit: contain;
        }
        .itag-group .product-tag--image { padding: 0; background: transparent; }
        .itag-group .product-tag-image { display: block; width: 100%; height: 100%; border-radius: inherit; }
        .itag-group .product-tag--image .product-tag-content { min-width: 0; min-height: 0; border-radius: inherit; }
    `;

    function normalizeIds(value) {
        if (Array.isArray(value)) return value.flatMap(normalizeIds);
        if (value && typeof value === "object") return normalizeIds(value.id);
        if (typeof value !== "number" && typeof value !== "string") return [];
        return String(value).split(/[\s,;]+/).filter((id) => /^[1-9]\d*$/.test(id));
    }

    function categoryIds(root, categoryHost, product = {}) {
        const explicitIds = normalizeIds(root.dataset.categoryId);
        const inheritedIds = normalizeIds(categoryHost?.dataset.categoryId);
        if (explicitIds.length) return new Set(explicitIds);
        if (inheritedIds.length) return new Set(inheritedIds);
        return new Set(normalizeIds([
            root.dataset.categoryIds,
            root.dataset.productCategoryId, root.dataset.productCategoryIds,
            product.category_id, product.category_ids, product.category, product.categories,
        ]));
    }

    function createTagMatcher(tags, context) {
        const globalTags = [];
        const byProduct = new Map();
        const byCategory = new Map();
        for (const tag of tags) {
            if (tag.tag_context !== "all" && tag.tag_context !== context) continue;
            if (tag.id_type === "all") {
                globalTags.push(tag);
                continue;
            }
            const index = tag.id_type === "products" ? byProduct : tag.id_type === "category" ? byCategory : null;
            if (!index) continue;
            for (const id of normalizeIds(tag.ids)) {
                if (!index.has(id)) index.set(id, []);
                index.get(id).push(tag);
            }
        }

        return (root, productIds, categories, fallback) => {
            let selected;
            for (const id of productIds) {
                const matches = byProduct.get(id);
                if (matches) for (const tag of matches) (selected ??= new Set(globalTags)).add(tag);
            }
            for (const id of categories) {
                const matches = byCategory.get(id);
                if (matches) for (const tag of matches) (selected ??= new Set(globalTags)).add(tag);
            }
            const candidates = selected ? [...selected].sort((left, right) => left.order - right.order) : globalTags;
            let product;
            return candidates.filter((tag) => !tag.matchesCondition
                || tag.matchesCondition(product ??= conditionProduct(root, fallback, categories)));
        };
    }

    function safeLink(value) {
        if (typeof value !== "string" || !value || /[\s\\\u0000-\u001f\u007f]/.test(value)) return null;
        if (!/^https?:\/\//i.test(value) && !/^\/(?!\/)/.test(value)) return null;
        try {
            return new URL(value, location.origin).href;
        } catch {
            return null;
        }
    }

    function makeBadge(tag, root, context) {
        const link = tag.clickable ? safeLink(tag.tag_link) : null;
        const productLink = tag.source_action === "openProduct" && context === "product_card"
            ? safeLink(root.dataset.productUrl || root.querySelector("a[href]")?.href) : null;
        const buyButton = tag.source_action === "addToCart" ? root.querySelector(cartButton) : null;
        const destination = link || productLink;
        const badge = document.createElement(destination ? "a" : buyButton ? "button" : "span");
        badge.className = "product-tag";
        badge.dataset.tag = String(tag.id);
        badge.classList.toggle("product-tag--promotional", context === "product_card" && tag.tag_category === "promotional");
        badgeRenderer.applyContent(badge, tag.text, tag.tag_type === "image" ? tag.image_url : null);
        if (destination) {
            badge.href = destination;
            badge.addEventListener("click", (event) => event.stopPropagation());
        } else if (buyButton) {
            badge.type = "button";
            badge.addEventListener("click", (event) => {
                event.preventDefault();
                event.stopPropagation();
                root.querySelector(cartButton)?.click();
            });
        }
        badgeRenderer.applyBadge(badge, tag.custom?.tag);
        badgeRenderer.applyCustomCSS(badge, tag.custom_css);
        badgeRenderer.applyIcon(badge, tag.custom?.tag?.icon);
        return badge;
    }

    function placeBadge(group, tag, root, context) {
        const badge = makeBadge(tag, root, context);
        const onImage = tag.tag_container === "product_image";
        if (!onImage) {
            group.append(badge);
            return badge;
        }
        const style = tag.custom?.container;
        if (badgeRenderer.hasAlignment(style)) {
            badgeRenderer.place(badge, group, style, true);
            return badge;
        }
        const position = tagPositions.has(tag.tag_position) ? tag.tag_position : "top_left";
        let slot = group.querySelector(`.itag-slot[data-position="${position}"]`);
        if (!slot) {
            slot = document.createElement("div");
            slot.className = "itag-slot";
            slot.dataset.position = position;
            group.append(slot);
        }
        slot.append(badge);
        return badge;
    }

    function updateGroup(target, root, records, context, placement, product, productKey) {
        if (!target) return;
        let placements = groups.get(target);
        const current = placements?.get(placement);
        if (!current && !records.length) return;
        if (current?.group.isConnected && current.productKey === productKey && current.records.length === records.length
            && records.every((record, index) => record === current.records[index])) {
            if (placement === "card-end" && current.group !== target.lastElementChild) target.append(current.group);
            if (current.responsive.length && !responsiveGroups.has(current)) {
                responsiveGroups.add(current);
                for (const { badge, rules } of current.responsive) badgeRenderer.applyResponsiveCSS(badge, rules, viewportWidth);
            }
            return;
        }
        current?.group.remove();
        if (current) responsiveGroups.delete(current);
        placements?.delete(placement);
        if (!records.length) return;
        const group = document.createElement("div");
        group.className = context === "product_card" ? "itag-group itag-card" : "itag-group";
        if (context === "product_page" && placement !== "image") group.classList.add("itag-product-title");
        const responsive = [];
        const orderedRecords = context === "product_card"
            ? [...records].sort((left, right) =>
                Number(right.tag_category === "promotional") - Number(left.tag_category === "promotional"))
            : records;
        for (const tag of orderedRecords) {
            const badge = placeBadge(group, tag, root, context);
            for (const rule of tag.conditionalRules) {
                if (rule.matches(product)) badgeRenderer.applyCustomCSS(badge, rule.css);
            }
            const rules = tag.responsive_styles;
            if (rules?.length) {
                badgeRenderer.applyResponsiveCSS(badge, rules, viewportWidth);
                responsive.push({ badge, rules });
            }
        }
        if (placement === "image") {
            if (getComputedStyle(target).position === "static") target.classList.add("itag-image-host");
            group.classList.add("itag-overlay");
            target.prepend(group);
        } else if (placement === "card-end") {
            target.append(group);
        } else {
            target.before(group);
        }
        if (!placements) {
            placements = new Map();
            groups.set(target, placements);
        }
        const entry = { group, records, responsive, productKey };
        placements.set(placement, entry);
        if (responsive.length) responsiveGroups.add(entry);
    }

    function updateViewport() {
        const width = window.innerWidth;
        if (viewportWidth === width) return;
        viewportWidth = width;
        for (const entry of responsiveGroups) {
            if (!entry.group.isConnected) {
                responsiveGroups.delete(entry);
                continue;
            }
            for (const { badge, rules } of entry.responsive) badgeRenderer.applyResponsiveCSS(badge, rules, width);
        }
    }

    function conditionProduct(root, fallback, categories) {
        const name = root.dataset.productName ?? fallback?.dataset.productName;
        const rawPrice = (root.dataset.productPrice ?? fallback?.dataset.productPrice ?? "").trim();
        const priceText = /^\d+(?:\.\d{3})*,\d+$/.test(rawPrice)
            ? rawPrice.replaceAll(".", "").replace(",", ".") : rawPrice;
        const price = /^\d+(?:\.\d+)?$/.test(priceText) ? Number(priceText) : NaN;
        const ids = new Set([
            ...(categories ?? []),
            ...normalizeIds([root.dataset.categoryIds, root.dataset.productCategoryIds, root.dataset.productCategoryId]),
        ]);
        return { name: name?.trim() || null, price: Number.isFinite(price) ? price : null, categories: ids.size ? ids : null };
    }

    function renderMatches(matching, root, context, images, titleTarget, categories, fallback) {
        const imageTags = [], contentTags = [];
        for (const tag of matching) {
            if (tag.tag_container === "product_image") imageTags.push(tag);
            else contentTags.push(tag);
        }
        const product = matching.some((tag) => tag.conditionalRules.length) ? conditionProduct(root, fallback, categories) : null;
        const productKey = product ? JSON.stringify([product.name, product.price, [...(product.categories ?? [])].sort()]) : undefined;
        for (const image of images) updateGroup(image, root, imageTags, context, "image", product, productKey);
        if (context === "product_card") {
            updateGroup(root, root, contentTags, context, "card-end", product, productKey);
            return;
        }
        updateGroup(titleTarget, root, contentTags, context, "before", product, productKey);
    }

    function cardElement(card, selector) {
        for (const node of card.querySelectorAll(selector)) {
            if (node.closest(cardSelector) === card) return node;
        }
        return null;
    }

    function alignCardTagRows() {
        const areas = [];
        for (const card of renderedCards.keys()) {
            const group = groups.get(card)?.get("card-end")?.group;
            if (!group?.isConnected) continue;
            group.style.minHeight = "";
            areas.push({ card, group });
        }

        const rows = new Map();
        for (const { card, group } of areas) {
            if (!group.getClientRects().length) continue;
            const top = Math.round(card.getBoundingClientRect().top);
            const height = Math.ceil(group.getBoundingClientRect().height);
            const row = rows.get(top) ?? { height: 0, groups: [] };
            row.height = Math.max(row.height, height);
            row.groups.push(group);
            rows.set(top, row);
        }
        for (const { height, groups: rowGroups } of rows.values()) {
            if (rowGroups.length < 2) continue;
            for (const group of rowGroups) group.style.minHeight = `${height}px`;
        }
    }

    function scanCards(matchTags, cards) {
        for (const card of cards) {
            const previous = renderedCards.get(card);
            if (!card.isConnected || !card.matches(cardSelector)) {
                if (previous) {
                    updateGroup(previous.image, card, [], "product_card", "image");
                    updateGroup(card, card, [], "product_card", "card-end");
                    renderedCards.delete(card);
                }
                continue;
            }
            const gridProductId = card.dataset.gridId?.match(/(?:^|-)(\d+)-[^-]+$/)?.[1];
            const ancestorGrid = card.parentElement?.closest("[data-grid-id]");
            const ancestorProductId = ancestorGrid?.dataset.gridId?.match(/(?:^|-)(\d+)-[^-]+$/)?.[1];
            const productIds = normalizeIds([gridProductId ?? ancestorProductId, card.dataset.productId]);
            const categories = categoryIds(card, ancestorGrid);
            const matching = matchTags(card, productIds, categories, ancestorGrid);
            if (!matching.length && !previous && !diagnostics) continue;
            const image = cardElement(card, "figure, .product-image");
            if (previous && previous.image !== image) updateGroup(previous.image, card, [], "product_card", "image");
            renderMatches(matching, card, "product_card", [image], null, categories, ancestorGrid);
            if (matching.length || diagnostics) renderedCards.set(card, { image, productIds, matches: matching.length });
            else renderedCards.delete(card);
        }
        alignCardTagRows();
        if (diagnostics) {
            const sampleProductIds = new Set();
            let matches = 0;
            for (const card of renderedCards.values()) {
                matches += card.matches;
                if (sampleProductIds.size < 10) card.productIds.forEach((id) => sampleProductIds.add(id));
            }
            Object.assign(diagnostics, {
                cards: renderedCards.size,
                cardMatches: matches,
                displayedBadges: document.querySelectorAll(".itag-group .product-tag").length,
                sampleProductIds: [...sampleProductIds],
            });
        }
    }

    function scanProduct(matchTags, root, productId, pageCategories) {
        if (!root.isConnected) return;
        const galleries = new Set([...document.querySelectorAll(gallerySelector)]
            .filter((gallery) => !gallery.closest(cardSelector) && !gallery.parentElement?.closest(gallerySelector))
            .map((gallery) => gallery.querySelector(".product-gallery-main .owl-stage-outer, .product-gallery-mobile .owl-stage-outer")
                ?? gallery.querySelector(".owl-stage-outer")
                ?? gallery.querySelector(".product-gallery-main")
                ?? gallery));
        for (const previous of productGalleries) {
            if (!galleries.has(previous)) updateGroup(previous, root, [], "product_page", "image");
        }
        productGalleries = galleries;
        const title = root.querySelector(".product-title, #product-title");
        const heading = root.querySelector("h1");
        const titleTarget = title ?? heading?.closest("a") ?? heading;
        if (productTitleTarget !== titleTarget) {
            updateGroup(productTitleTarget, root, [], "product_page", "before");
            productTitleTarget = titleTarget;
        }
        const categories = root.hasAttribute("data-category-ids")
            ? new Set(normalizeIds(root.dataset.categoryIds)) : pageCategories;
        const matching = matchTags(root, [productId], categories);
        renderMatches(matching, root, "product_page", galleries, titleTarget, categories);
        if (diagnostics) {
            diagnostics.pageProductIds = [productId];
            diagnostics.pageCategoryIds = [...categories];
            diagnostics.pageMatches = matching.length;
            diagnostics.displayedBadges = document.querySelectorAll(".itag-group .product-tag").length;
        }
    }

    function observeStorefront(matchTags, productInfo, productId, categories) {
        const dirtyCards = new Set();
        const galleryStructure = `${gallerySelector}, .owl-stage-outer`;
        let productDirty = false;
        let resizePending = false;
        let frame;

        function addCards(node) {
            const owner = node.closest(cardSelector);
            if (owner) dirtyCards.add(owner);
            if (renderedCards.has(node)) dirtyCards.add(node);
            for (const card of node.querySelectorAll(cardSelector)) dirtyCards.add(card);
        }

        function schedule() {
            if (frame != null) return;
            frame = requestAnimationFrame(() => {
                frame = null;
                if (resizePending) {
                    resizePending = false;
                    updateViewport();
                    if (!productInfo && !dirtyCards.size) alignCardTagRows();
                }
                if (productDirty) {
                    productDirty = false;
                    scanProduct(matchTags, productInfo, productId, categories);
                }
                if (dirtyCards.size) {
                    scanCards(matchTags, dirtyCards);
                    dirtyCards.clear();
                }
            });
        }

        function initScan() {
            updateViewport();
            if (productInfo) scanProduct(matchTags, productInfo, productId, categories);
            else scanCards(matchTags, document.querySelectorAll(cardSelector));
        }

        new MutationObserver((mutations) => {
            for (const { target, addedNodes, removedNodes, type } of mutations) {
                if (target.closest?.(".itag-group")) continue;
                if (type === "attributes") {
                    if (!productInfo) addCards(target);
                    else if (productInfo.contains(target)) productDirty = true;
                    continue;
                }
                for (const nodes of [addedNodes, removedNodes]) {
                    for (const node of nodes) {
                        if (node.nodeType !== Node.ELEMENT_NODE || node.matches(".itag-group")) continue;
                        if (productInfo) {
                            productDirty ||= productInfo.contains(target) || node.matches(galleryStructure)
                                || Boolean(node.querySelector(galleryStructure));
                        } else {
                            const owner = target.closest(cardSelector);
                            if (owner) dirtyCards.add(owner);
                            addCards(node);
                        }
                    }
                }
            }
            if (productDirty || dirtyCards.size) schedule();
        }).observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-grid-id", "data-product-id", "data-category-id", "data-category-ids",
                "data-product-category-id", "data-product-category-ids", "data-product-url",
                "data-product-name", "data-product-price"],
        });
        window.addEventListener("resize", () => {
            resizePending = true;
            schedule();
        }, { passive: true });
        window.addEventListener("load", initScan, { once: true });
        initScan();
    }

    async function start() {
        if (document.getElementById("itag-store-styles")) return;
        const stylesheet = document.createElement("style");
        stylesheet.id = "itag-store-styles";
        stylesheet.textContent = styles;
        document.head.append(stylesheet);
        try {
            const productInfo = document.getElementById("product-info");
            let endpoint = api;
            let productId, categories;
            if (productInfo) {
                const product = window.dooca?.product ?? {};
                [productId] = normalizeIds(productInfo.dataset.productId ?? product.id);
                if (!productId) throw new Error("ID do produto ausente em #product-info.");
                categories = productInfo.hasAttribute("data-category-ids")
                    ? new Set(normalizeIds(productInfo.dataset.categoryIds))
                    : categoryIds(productInfo, productInfo.closest("[data-category-id]"), product);
                const url = new URL(`${api}/product`);
                url.searchParams.set("product_id", productId);
                for (const id of [...categories].sort()) url.searchParams.append("category_ids", id);
                endpoint = url.href;
            }
            if (diagnostics) diagnostics.endpoint = endpoint;
            let pending;
            const fetchTags = () => pending ??= (async () => {
                const response = await fetch(endpoint, { credentials: "omit" });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                if (!Array.isArray(data)) throw new Error("Resposta de tags inválida.");
                return data;
            })();
            const records = typeof GET_CACHED_DATA === "function"
                ? await GET_CACHED_DATA(`itag:storefront:v1:${endpoint}`, tagCacheTTL, fetchTags, true, "ITAGStorefront", "tags")
                : await fetchTags();
            if (!Array.isArray(records)) throw new Error("Resposta de tags inválida.");
            const now = records.some((tag) => tag?.schedule?.ends_at)
                ? new Intl.DateTimeFormat("sv-SE", {
                    timeZone: "America/Sao_Paulo",
                    dateStyle: "short",
                    timeStyle: "medium",
                }).format(new Date()).replace(" ", "T")
                : null;
            const compiledConditions = new Map();
            const tags = records.filter((tag) => tag && tag.active !== false && typeof tag.text === "string"
                && (!tag.schedule?.ends_at || now < tag.schedule.ends_at)
                && ["product_image", "product_title"].includes(tag.tag_container))
                .map((tag, order) => {
                    let matchesCondition = null;
                    if (tag.condition != null) {
                        try {
                            matchesCondition = tagCondition.compile(tag.condition);
                        } catch (error) {
                            if (diagnostics) console.warn(`[ITAG] Condição inválida na tag ${tag.id}.`, error.message);
                            matchesCondition = () => false;
                        }
                    }
                    const conditionalRules = [];
                    for (const rule of Array.isArray(tag.conditional_styles) ? tag.conditional_styles : []) {
                        if (typeof rule?.property !== "string" || typeof rule.value !== "string") continue;
                        if (!compiledConditions.has(rule.condition)) {
                            let matches = null;
                            try {
                                matches = tagCondition.compile(rule.condition);
                            } catch (error) {
                                if (diagnostics) console.warn("[ITAG] Condição de CSS inválida.", error.message);
                            }
                            compiledConditions.set(rule.condition, matches);
                        }
                        const matches = compiledConditions.get(rule.condition);
                        if (matches) conditionalRules.push({ matches, css: `${rule.property}: ${rule.value};` });
                    }
                    return { ...tag, order, matchesCondition, conditionalRules };
                });
            if (diagnostics) Object.assign(diagnostics, { state: "loaded", tags: tags.length });
            if (!tags.length) return;
            const matchTags = createTagMatcher(tags, productInfo ? "product_page" : "product_card");
            observeStorefront(matchTags, productInfo, productId, categories);
            if (diagnostics) console.info("[ITAG] Diagnóstico da loja", diagnostics);
        } catch (error) {
            stylesheet.remove();
            if (diagnostics) Object.assign(diagnostics, { state: "error", error: error.message });
            console.warn("[ITAG] Não foi possível carregar as tags da loja.", error);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})();
