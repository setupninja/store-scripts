# Propósito

O script `product/cupom-btn-product.js` exibe uma etiqueta clicável de cupom abaixo do preço PIX na página do produto, aplica o cupom automaticamente ao adicionar o item ao carrinho e anima o novo valor na tela.

# Como é feito

1. Lê `variation_id` no `#form-add-cart` e consulta `https://monte-seu-pc.setupninja.com.br/quick_data/coupons/product?variationId=...`.
2. Calcula o desconto (percentual, fixo ou extraído de `discountText`) e aplica 15% adicional (`* 0.85`) se `couponData.hasPixDiscount === true`.
3. Insere `#ninja-coupon-pill-wrapper` após `.product-price-final.pix`.
4. Ao carregar, valida contra `https://api-checkout.app.dooca.store/checkout/carts/{cartToken}` (usando `_dc_cart`) se o item e o cupom já estão no carrinho.
5. Ao clicar: copia o código, salva `_dc_coupon_code` no `localStorage`, envia `POST /action/cart/add`, aplica o cupom na API de checkout (`shopid: 174137`), anima o preço (`animatePriceSlotMachine`) e abre `#cart-redirect-modal` (ou dispara `on-buy-together-add-cart`).

# Regras, detalhes e nuances

- **Cupons ignorados:** Não exibe a etiqueta se `!hasCoupon`, `!code`, `type === "freight"` ou se o preço atual for menor que `minPurchase`.
- **Prevenção de duplicidade:** Aborta se `#ninja-coupon-pill-wrapper` já existir.
- **Estado da sessão:** Grava `ninja_coupon_applied_{variationId}` no `sessionStorage`, mas sempre confirma contra o estado real do carrinho na API.

## Documentações Relacionadas

- [Assistente De Inteligência Artificial](Assistente%20De%20Inteligência%20Artificial.md)
- [Barra Fixa De Compra Ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md)
