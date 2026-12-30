(() => {
    "use strict";

    const INITIALIZED_KEY = "__setupNinjaPromotionTagInitialized";

    if (window[INITIALIZED_KEY]) return;
    window[INITIALIZED_KEY] = true;

    const promotion = window.ACTUAL_PROMOTION;

    if (!promotion) {
        console.warn("[Promo Tag] ACTUAL_PROMOTION não encontrada.");
        return;
    }

    const SELECTORS = {
        productCard: ".product-card",
        originalTag: '[data-tag="16987"]',
        targetContainer: ".product-image .product-tags",
        fullDeliveryTag: "#entrega-full-tag",
        injectedTag: ".sn-promo-tag"
    };

    const CONFIG = {
        secondaryColor: promotion.secondaryColor || "#fff",
        rectColor: promotion.rectColor || promotion.primaryColor || "#fff",
        backgroundColor: promotion.primaryColor || "#000",
        textColor: promotion.tagTextColor || "#fff",
        topText: promotion.tagTextTop || "",
        bottomText: promotion.tagTextBottom || "",
        title: promotion.tagTitle || "",
        link: createPromotionLink(promotion.promotionLink)
    };

    const pendingCards = new Set();

    let observer = null;
    let animationFrameId = null;

    const visibilityObserver =
        "IntersectionObserver" in window
            ? new IntersectionObserver(
                (entries) => {
                    for (const entry of entries) {
                        entry.target.classList.toggle(
                            "sn-promo-tag--visible",
                            entry.isIntersecting
                        );
                    }
                },
                {
                    rootMargin: "150px 0px",
                    threshold: 0
                }
            )
            : null;

    function createPromotionLink(link) {
        if (!link) return "#";

        try {
            const url = new URL(link, window.location.href);

            if (url.hostname !== "setupninja.com.br" && !url.hostname.endsWith(".setupninja.com.br")) {
                url.searchParams.set("utm_source", "promocaotag");
            }

            return url.href;
        } catch {
            return link;
        }
    }

    function configureCssVariables() {
        const rootStyle = document.documentElement.style;

        rootStyle.setProperty(
            "--sn-promo-secondary-color",
            CONFIG.secondaryColor
        );

        rootStyle.setProperty(
            "--sn-promo-rect-color",
            CONFIG.rectColor
        );

        rootStyle.setProperty(
            "--sn-promo-background",
            CONFIG.backgroundColor
        );

        rootStyle.setProperty(
            "--sn-promo-text-color",
            CONFIG.textColor
        );
    }

    function installFont() {
        if (document.querySelector('link[data-sn-promo-font="syne"]')) {
            return;
        }

        const fontLink = document.createElement("link");

        fontLink.rel = "stylesheet";
        fontLink.href =
            "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap";

        fontLink.dataset.snPromoFont = "syne";

        document.head.appendChild(fontLink);
    }

    function installStyles() {
        if (document.getElementById("sn-promo-tag-styles")) return;

        const style = document.createElement("style");

        style.id = "sn-promo-tag-styles";

        style.textContent = `
      .sn-promo-tag {
        position: relative;
        z-index: 11;

        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;

        min-width: 62px;
        max-width: 80px;
        min-height: 34px;
        padding: 0 5px;

        overflow: visible;
        cursor: pointer;

        font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif !important;

        color: var(--sn-promo-text-color, #fff);
        background: var(--sn-promo-background, #000);

        border-radius: 10px;
        box-shadow:
          0 2px 8px rgba(0, 0, 0, 0.28),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);

        text-decoration: none;

        transform: translateZ(0);
        transition:
          transform 0.2s ease,
          filter 0.2s ease;

        animation: sn-promo-fade-in 0.2s ease-in-out forwards;

        contain: layout style;
      }

      .sn-promo-tag:hover {
        filter: brightness(1.12);
        transform: translateZ(0) scale(1.04);
      }

      .sn-promo-tag:active {
        transform: translateZ(0) scale(0.97);
      }

      .sn-promo-tag:focus-visible {
        outline: 2px solid var(--sn-promo-rect-color, #fff);
        outline-offset: 2px;
      }

      .sn-promo-tag__inner {
        position: relative;
        z-index: 1;

        display: flex;
        flex-direction: column;
        align-items: center;

        color: var(--sn-promo-text-color, #fff);
        text-shadow: 0 0 6px #000;
      }

      .sn-promo-tag__inner span {
        color: var(--sn-promo-text-color, #fff) !important;
      }

      .sn-promo-tag__top {
        font-size: 13px;
        font-weight: 700;
        line-height: 12px;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        opacity: 0.85;
      }

      .sn-promo-tag__bottom {
        font-size: 10px;
        font-weight: 800;
        line-height: 13px;
        letter-spacing: 0.01em;
        white-space: nowrap;
      }

      .sn-promo-tag__corner {
        position: absolute;
        top: -2px;
        right: -2px;
        z-index: 3;

        width: 9px;
        height: 9px;

        border-top: 2px solid var(--sn-promo-rect-color, #fff);
        border-right: 2px solid var(--sn-promo-rect-color, #fff);
        border-top-right-radius: 4px;

        pointer-events: none;

        animation: sn-promo-corner-flash 2.4s ease-in-out infinite;
        animation-delay: 0.18s;
        animation-play-state: paused;
      }

      .sn-promo-tag--visible .sn-promo-tag__corner {
        animation-play-state: running;
      }

      .product-card
      [data-tag="16987"][data-sn-promo-hidden="true"] {
        display: none !important;
      }

      .product-card
      .product-link
      > span:not([data-tag="12132"]):not([data-tag="22850"]) {
        color: var(--sn-promo-secondary-color, #fff) !important;
      }

      @keyframes sn-promo-fade-in {
        from {
          opacity: 0;
        }

        to {
          opacity: 1;
        }
      }

      @keyframes sn-promo-corner-flash {
        0%,
        25% {
          opacity: 0;
        }

        50% {
          opacity: 1;
        }

        80%,
        100% {
          opacity: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .sn-promo-tag,
        .sn-promo-tag__corner {
          animation: none;
          transition: none;
        }
      }
    `;

        document.head.appendChild(style);
    }

    function createPromotionTag() {
        const tag = document.createElement("div");
        const corner = document.createElement("span");
        const inner = document.createElement("div");
        const topText = document.createElement("span");
        const bottomText = document.createElement("span");

        tag.className = "sn-promo-tag";
        tag.title = CONFIG.title;
        tag.tabIndex = 0;
        tag.setAttribute("role", "link");
        tag.ariaHidden = true
        tag.ariaLabel = `${CONFIG.topText} ${CONFIG.bottomText}`

        corner.className = "sn-promo-tag__corner";
        corner.setAttribute("aria-hidden", "true");

        inner.className = "sn-promo-tag__inner";

        topText.className = "sn-promo-tag__top";
        topText.textContent = CONFIG.topText;
        topText.ariaHidden = true;

        bottomText.className = "sn-promo-tag__bottom";
        bottomText.textContent = CONFIG.bottomText;
        bottomText.ariaHidden = true;

        inner.append(topText, bottomText);
        tag.append(corner, inner);

        if (visibilityObserver) {
            visibilityObserver.observe(tag);
        } else {
            tag.classList.add("sn-promo-tag--visible");
        }

        return tag;
    }

    function processProductCard(productCard) {
        if (!productCard?.isConnected) return;

        const originalTag = productCard.querySelector(
            SELECTORS.originalTag
        );

        if (!originalTag) return;

        const targetContainer = productCard.querySelector(
            SELECTORS.targetContainer
        );

        if (!targetContainer) return;

        const fullDeliveryTag = productCard.querySelector(
            SELECTORS.fullDeliveryTag
        );

        if (fullDeliveryTag) {
            fullDeliveryTag.remove();
        }

        const existingPromotionTag = productCard.querySelector(
            SELECTORS.injectedTag
        );

        if (!existingPromotionTag) {
            targetContainer.appendChild(createPromotionTag());
        }

        originalTag.dataset.snPromoHidden = "true";

        if (
            productCard.style.getPropertyValue(
                "--product-card-primary-color"
            ) !== CONFIG.backgroundColor
        ) {
            productCard.style.setProperty(
                "--product-card-primary-color",
                CONFIG.backgroundColor
            );
        }
    }

    function flushPendingCards() {
        animationFrameId = null;

        const cards = Array.from(pendingCards);
        pendingCards.clear();

        for (const card of cards) {
            processProductCard(card);
        }
    }

    function queueProductCard(productCard) {
        if (!productCard?.isConnected) return;

        pendingCards.add(productCard);

        if (animationFrameId !== null) return;

        animationFrameId = requestAnimationFrame(flushPendingCards);
    }

    function inspectAddedNode(node) {
        if (!(node instanceof Element)) return;

        if (node.matches(SELECTORS.productCard)) {
            queueProductCard(node);
        }

        const parentProductCard = node.closest(SELECTORS.productCard);

        if (parentProductCard) {
            queueProductCard(parentProductCard);
        }

        const nestedProductCards = node.querySelectorAll(
            SELECTORS.productCard
        );

        for (const productCard of nestedProductCards) {
            queueProductCard(productCard);
        }
    }

    function activatePromotionTag(event, promotionTag) {
        event.preventDefault();
        event.stopPropagation();

        if (CONFIG.link && CONFIG.link !== "#") {
            window.location.assign(CONFIG.link);
        }
    }

    function installEventDelegation() {
        document.addEventListener("click", (event) => {
            if (!(event.target instanceof Element)) return;

            const promotionTag = event.target.closest(
                SELECTORS.injectedTag
            );

            if (!promotionTag) return;

            activatePromotionTag(event, promotionTag);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            if (!(event.target instanceof Element)) return;

            const promotionTag = event.target.closest(
                SELECTORS.injectedTag
            );

            if (!promotionTag) return;

            activatePromotionTag(event, promotionTag);
        });
    }

    function initialize() {
        configureCssVariables();
        installFont();
        installStyles();
        installEventDelegation();

        const initialProductCards = document.querySelectorAll(
            SELECTORS.productCard
        );

        for (const productCard of initialProductCards) {
            queueProductCard(productCard);
        }

        observer = new MutationObserver((mutationRecords) => {
            for (const mutation of mutationRecords) {
                for (const addedNode of mutation.addedNodes) {
                    inspectAddedNode(addedNode);
                }
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.body) {
        initialize();
    } else {
        document.addEventListener("DOMContentLoaded", initialize, {
            once: true
        });
    }
})();