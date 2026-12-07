# `product/cupom-btn-product.js` — Cupom na Página de Produto

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Exibe uma etiqueta clicável de cupom abaixo do preço PIX na página do produto, aplica o cupom automaticamente ao adicionar o item no carrinho e anima o novo valor na tela.

---

## 🎯 O que ele faz
1. **Consulta cupom disponível:** Lê o `variation_id` do formulário `#form-add-cart` e busca um cupom ativo em `https://monte-seu-pc.setupninja.com.br/quick_data/coupons/product?variationId=...`.
2. **Calcula o preço final:** Suporta cupom percentual (`percentage`), valor fixo (`fixed`) ou extraído de `discountText`. Se `couponData.hasPixDiscount === true`, aplica também os 15% do PIX (`* 0.85`).
3. **Renderiza a pílula do cupom:** Insere `#ninja-coupon-pill-wrapper` logo após `.product-price-final.pix`.
4. **Sincroniza com o carrinho real:** Ao carregar a página, consulta `https://api-checkout.app.dooca.store/checkout/carts/{cartToken}` (cookie `_dc_cart` e `localStorage._dc_cart`) para verificar se o produto e o cupom já estão aplicados.
5. **Aplica em um clique:** Ao clicar na etiqueta:
   - Copia o código para a área de transferência e salva `_dc_coupon_code` no `localStorage`.
   - Envia `POST /action/cart/add` e valida o cupom na API de checkout da Dooca (`shopid: 174137`).
   - Anima a troca do preço na página com efeito *slot machine* (`animatePriceSlotMachine`).
   - Aguarda 1 segundo e abre o modal nativo do carrinho (`#cart-redirect-modal`) ou dispara o evento `on-buy-together-add-cart`.

---

## ⚙️ Regras e Nuances Importantes
- **Cupons ignorados:** Não exibe a etiqueta se não houver cupom, se o cupom for de frete (`type === "freight"`), ou se o preço do produto for menor que `minPurchase`.
- **Prevenção de duplicidade:** Não executa novamente se `#ninja-coupon-pill-wrapper` já existir na página.
- **Persistência na sessão:** Salva `ninja_coupon_applied_{variationId}` no `sessionStorage`, mas sempre valida contra o estado real do carrinho na API.

---

## 🔗 Documentações Relacionadas
- [Barra Fixa de Compra ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md) — Barra fixa de compra que acompanha o usuário na mesma página de produto.
- [Assistente de Inteligência Artificial](Assistente%20De%20Inteligência%20Artificial.md) — Também interage com o carrinho e token `_dc_cart` da Dooca.
