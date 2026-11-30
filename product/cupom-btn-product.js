(async function initNinjaCouponPill() {
    const CONFIG = {
        shopId: '174137',
        apiUrl: 'https://monte-seu-pc.setupninja.com.br/quick_data/coupons/product'
    };

    if (document.getElementById('ninja-coupon-pill-wrapper')) return;

    const form = document.querySelector('#form-add-cart') || document.querySelector('form[action*="/action/cart/add"]');
    if (!form) return;

    const variationInput = form.querySelector('input[name="variation_id"]');
    const variationId = variationInput ? variationInput.value : null;
    if (!variationId) return;

    const pixContainer = document.querySelector('.product-price-final.pix');
    const priceEl = pixContainer ? pixContainer.querySelector('.total') : document.querySelector('.total');
    if (!pixContainer || !priceEl) return;

    function parseBrlPrice(text) {
        if (!text) return 0;
        const cleaned = text
            .replace(/[^\d,\.]/g, '')
            .replace(/\./g, '')
            .replace(',', '.');
        return parseFloat(cleaned) || 0;
    }

    function formatBrlPrice(value) {
        return 'R$ ' + value.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function extractDiscountPercent(data) {
        if (data.discountPercent) return parseFloat(data.discountPercent);
        if (data.discountText) {
            const match = data.discountText.match(/(\d+(?:[\.,]\d+)?)\s*%/);
            if (match) return parseFloat(match[1].replace(',', '.'));
        }
        return 10;
    }

    function getCartToken() {
        const match = document.cookie.match(/(?:^|;\s*)_dc_cart=([^;]+)/);
        return match ? decodeURIComponent(match[1]) : null;
    }

    const originalPrice = parseBrlPrice(priceEl.textContent);
    if (originalPrice <= 0) return;
    const originalPriceFormatted = formatBrlPrice(originalPrice);

    let couponData = null;
    try {
        const res = await fetch(`${CONFIG.apiUrl}?variationId=${encodeURIComponent(variationId)}`);
        if (res.ok) {
            couponData = await res.json();
        }
    } catch (err) {
        return;
    }

    if (!couponData || !couponData.hasCoupon || !couponData.code) {
        return;
    }

    if (couponData.minPurchase && originalPrice < parseFloat(couponData.minPurchase)) {
        return;
    }

    const SESSION_KEY = `ninja_coupon_applied_${variationId}`;
    const isFreight = couponData.type === 'freight';
    const discountVal = parseFloat(couponData.discountValue) || 0;
    const isFreeFreight = isFreight && couponData.discountType === 'percentage' && discountVal >= 100;

    let discountAmount = 0;
    if (!isFreight) {
        if (couponData.discountType === 'percentage') {
            discountAmount = originalPrice * (discountVal / 100);
        } else if (couponData.discountType === 'fixed') {
            discountAmount = Math.min(originalPrice, discountVal);
        } else {
            const matchPercent = couponData.discountText ? couponData.discountText.match(/(\d+(?:[\.,]\d+)?)\s*%/) : null;
            if (matchPercent) {
                discountAmount = originalPrice * (parseFloat(matchPercent[1].replace(',', '.')) / 100);
            }
        }

        if (discountAmount <= 0) return;
    }

    const finalPrice = Math.max(0, originalPrice - discountAmount);
    const finalPriceFormatted = formatBrlPrice(finalPrice);
    const savingsFormatted = formatBrlPrice(discountAmount);

    const freightDiscountLabel = couponData.discountText || formatBrlPrice(discountVal);
    const defaultStatusText = isFreight
        ? (isFreeFreight ? 'Frete grátis' : `Frete ${freightDiscountLabel}`)
        : 'Inserir cupom';
    const appliedStatusText = isFreight
        ? (isFreeFreight ? 'Frete grátis ✓' : `Frete ${freightDiscountLabel} ✓`)
        : `Cupom aplicado (-${savingsFormatted})`;

    const styleId = 'style-ninja-smart-pill';
    if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          .ninja-smart-tag-container {
            display: inline-flex;
            align-items: center;
            max-width: 100%;
            margin-top: 8px;
            margin-bottom: 6px;
            font-family: inherit;
            user-select: none;
          }
          .ninja-smart-tag {
            display: inline-flex;
            align-items: center;
            max-width: 100%;
            gap: 8px;
            background: #111217;
            border: 1px dashed rgba(255, 115, 0, 0.45);
            border-radius: 6px;
            padding: 5px 10px;
            cursor: pointer;
            box-shadow: none !important;
            transition: background 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
          }
          .ninja-smart-tag:not(.applied):hover {
            background: #171922;
            border-color: rgba(255, 115, 0, 0.7);
            opacity: 0.95;
          }
          .ninja-smart-tag-left {
            display: flex;
            align-items: center;
            gap: 6px;
            min-width: 0;
            flex: 1 1 auto;
          }
          .ninja-smart-tag svg {
            fill: none !important;
            stroke: #FF7300;
            width: 16px;
            height: 16px;
            flex-shrink: 0;
            transition: stroke 0.2s ease;
          }
          .ninja-smart-tag-code {
            color: #FFFFFF;
            font-weight: 800;
            font-size: 13px;
            letter-spacing: 0.4px;
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .ninja-smart-tag-divider {
            width: 1px;
            height: 14px;
            flex-shrink: 0;
            background: rgba(255, 255, 255, 0.12);
          }
          .ninja-smart-tag-status {
            font-size: 12.5px;
            font-weight: 700;
            color: #00CE3E !important;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            letter-spacing: 0.1px;
            white-space: nowrap;
            flex-shrink: 0;
          }
          .ninja-smart-tag.applied {
            background: #0E1310;
            border: 1px dashed rgba(0, 206, 62, 0.5);
            cursor: default;
            box-shadow: none !important;
          }
          .ninja-smart-tag.applied svg {
            stroke: #00CE3E;
          }
          .ninja-smart-tag.is-freight {
            border-color: rgba(0, 206, 62, 0.45);
            background: #111217;
          }
          .ninja-smart-tag.is-freight.applied {
            background: #0E1310;
            border-color: rgba(0, 206, 62, 0.5);
          }
          .ninja-smart-tag.is-freight:not(.applied):hover {
            border-color: rgba(0, 206, 62, 0.75);
            background: #151820;
          }
          .ninja-smart-tag.is-freight svg {
            stroke: #00CE3E;
            transition: transform 0.3s ease, stroke 0.2s ease;
          }
          .ninja-smart-tag.is-freight:not(.applied):hover svg {
            transform: translateX(3px);
          }
          @keyframes ninjaTruckDrive {
            0% { transform: translateX(0); opacity: 1; }
            45% { transform: translateX(10px); opacity: 0; }
            46% { transform: translateX(-8px); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          .ninja-smart-tag.is-freight.freight-animate svg {
            animation: ninjaTruckDrive 0.6s ease-out;
          }
          @media (max-width: 520px) {
            .ninja-smart-tag {
              padding: 4px 8px;
              gap: 6px;
            }
            .ninja-smart-tag svg {
              width: 14px;
              height: 14px;
            }
            .ninja-smart-tag-code {
              font-size: 11.5px;
              letter-spacing: 0.2px;
            }
            .ninja-smart-tag-divider {
              height: 12px;
            }
            .ninja-smart-tag-status {
              font-size: 11.5px;
            }
          }
        `;
        document.head.appendChild(style);
    }

    function animatePriceSlotMachine(element, targetFormatted, duration = 1200) {
        return new Promise((resolve) => {
            const digits = "0123456789";
            const targetChars = targetFormatted.split("");
            const totalLen = targetChars.length;
            const startTime = performance.now();

            element.style.display = "inline-block";
            element.style.transition = "filter 0.2s ease, transform 0.2s ease, color 0.3s ease";
            element.style.color = "#FF7300";

            function frame(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const lockedCount = Math.floor(progress * totalLen);

                const currentBlur = Math.max(0, 2.2 * (1 - progress * 0.9));
                element.style.filter = `blur(${currentBlur.toFixed(1)}px)`;

                let display = "";
                for (let i = 0; i < totalLen; i++) {
                    const char = targetChars[i];
                    if (i < lockedCount || char === " " || char === "," || char === "." || char === "R" || char === "$") {
                        display += char;
                    } else {
                        display += digits[Math.floor(Math.random() * digits.length)];
                    }
                }

                element.innerText = display;

                if (progress < 1) {
                    requestAnimationFrame(frame);
                } else {
                    element.innerText = targetFormatted;
                    element.style.filter = "none";
                    element.style.color = "#00CE3E";
                    element.style.transform = "scale(1.12)";
                    setTimeout(() => {
                        element.style.transform = "scale(1)";
                        resolve();
                    }, 220);
                }
            }
            requestAnimationFrame(frame);
        });
    }

    const wrapper = document.createElement('div');
    wrapper.id = 'ninja-coupon-pill-wrapper';
    wrapper.className = 'ninja-smart-tag-container';

    const iconSvg = isFreight
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-truck preview-icon">
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
            <path d="M15 18H9"/>
            <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
            <circle cx="17" cy="18" r="2"/>
            <circle cx="7" cy="18" r="2"/>
          </svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ticket-percent preview-icon">
            <path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
            <path d="M9 9h.01"/>
            <path d="m15 9-6 6"/>
            <path d="M15 15h.01"/>
          </svg>`;

    wrapper.innerHTML = `
      <div class="ninja-smart-tag${isFreight ? ' is-freight' : ''}" id="ninja-smart-tag-btn" role="button"${couponData.description ? ` title="${couponData.description.replace(/"/g, '&quot;')}"` : ''}>
        <div class="ninja-smart-tag-left">
          ${iconSvg}
          <span class="ninja-smart-tag-code">${couponData.code}</span>
        </div>
        <div class="ninja-smart-tag-divider"></div>
        <span class="ninja-smart-tag-status" id="ninja-smart-status-text">${defaultStatusText}</span>
      </div>
    `;

    pixContainer.insertAdjacentElement('afterend', wrapper);

    const tagBtn = wrapper.querySelector('#ninja-smart-tag-btn');
    const statusText = document.getElementById('ninja-smart-status-text');

    async function verifyRealCartState() {
        const cartToken = getCartToken();
        const storedCoupon = localStorage.getItem('_dc_coupon_code');

        if (!cartToken || !storedCoupon || storedCoupon.toUpperCase().trim() !== couponData.code.toUpperCase().trim()) {
            sessionStorage.removeItem(SESSION_KEY);
            tagBtn.classList.remove('applied');
            statusText.innerText = defaultStatusText;
            if (!isFreight) {
                priceEl.innerText = originalPriceFormatted;
                priceEl.style.color = "";
                priceEl.style.filter = "none";
            }
            return;
        }

        try {
            const res = await fetch(`https://api-checkout.app.dooca.store/checkout/carts/${cartToken}?coupon=${encodeURIComponent(storedCoupon.trim())}&_=${Date.now()}`, {
                headers: {
                    'shopid': CONFIG.shopId,
                    'accept': 'application/json, text/plain, */*'
                }
            });
            const cartData = await res.json();

            const isProductInCart = Array.isArray(cartData.items) &&
                cartData.items.some(item => String(item.variation_id) === String(variationId));

            const isCouponValid = cartData.coupon &&
                cartData.coupon.toUpperCase().trim() === couponData.code.toUpperCase().trim();

            if (isProductInCart && isCouponValid) {
                sessionStorage.setItem(SESSION_KEY, 'true');
                tagBtn.classList.add('applied');
                statusText.innerText = appliedStatusText;
                if (!isFreight) {
                    animatePriceSlotMachine(priceEl, finalPriceFormatted, 1000);
                }
            } else {
                sessionStorage.removeItem(SESSION_KEY);
                tagBtn.classList.remove('applied');
                statusText.innerText = defaultStatusText;
                if (!isFreight) {
                    priceEl.innerText = originalPriceFormatted;
                    priceEl.style.color = "";
                    priceEl.style.filter = "none";
                }
            }
        } catch (e) { }
    }

    verifyRealCartState();

    function openNativeCartModal() {
        if (typeof updateCart === 'function') {
            try { updateCart(); } catch (e) {}
        }

        const modal = window.jQuery ? window.jQuery('#cart-redirect-modal') : null;

        if (modal && modal.length) {
            window.jQuery('body').addClass('modal-open').css('overflow', 'hidden');
            modal.fadeIn(300);

            modal.find('.modal__overlay, .modal__close, .cart-redirect-continue')
                .off('click.ninjaModal')
                .on('click.ninjaModal', closeNativeCartModal);

            modal.find('.cart-redirect-checkout')
                .off('click.ninjaModal')
                .on('click.ninjaModal', () => {
                    window.location.href = window.location.origin + '/carrinho';
                });
        } else {
            window.dispatchEvent(new CustomEvent('on-buy-together-add-cart'));
        }
    }

    function closeNativeCartModal() {
        if (window.jQuery) {
            window.jQuery('body').removeClass('modal-open').removeAttr('style');
            window.jQuery('#cart-redirect-modal').fadeOut(200);
        }
    }

    tagBtn.addEventListener('click', async function (e) {
        e.preventDefault();
        if (tagBtn.classList.contains('applied')) return;

        statusText.innerText = 'Aplicando...';

        try {
            await navigator.clipboard.writeText(couponData.code.trim());
        } catch { }

        try {
            localStorage.setItem('_dc_coupon_code', couponData.code.trim());

            const payload = new URLSearchParams();
            payload.append('variation_id', variationInput.value);

            await fetch('/action/cart/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: payload.toString()
            });

            const cartToken = getCartToken();
            if (cartToken) {
                try {
                    await fetch(`https://api-checkout.app.dooca.store/checkout/carts/${cartToken}?coupon=${encodeURIComponent(couponData.code.trim())}&_=${Date.now()}`, {
                        headers: {
                            'shopid': CONFIG.shopId,
                            'accept': 'application/json, text/plain, */*'
                        }
                    });
                } catch (apiErr) { }
            }

            sessionStorage.setItem(SESSION_KEY, 'true');

            if (isFreight) {
                tagBtn.classList.add('freight-animate');
                setTimeout(() => tagBtn.classList.remove('freight-animate'), 700);
            } else {
                await animatePriceSlotMachine(priceEl, finalPriceFormatted, 1200);
            }

            tagBtn.classList.add('applied');
            statusText.innerText = appliedStatusText;
            openNativeCartModal();

        } catch (err) {
            statusText.innerText = `Cupom copiado!`;
        }
    });
})();