# Propósito

O script `product/ia-widget.js` disponibiliza o assistente de Inteligência Artificial (**Satoshi**) na página de produto para responder dúvidas técnicas em tempo real, recomendar produtos compatíveis e adicioná-los diretamente ao carrinho.

# Como é feito

1. Identifica o produto atual via atributos `data-*` do `<script>`, `window.NINJA_CHAT_CONFIG` / `GRETA_CHAT_CONFIG`, `window.dooca.product`, `.NETREVIEWS_PRODUCT_STARS`, meta tags ou `#form-add-cart`.
2. Renderiza toda a interface em Shadow DOM (`#ninja-chat-host`), incluindo botão flutuante, janela de chat maximizável, galeria com *lightbox*, cards de produto e barra lateral com abas **Histórico** e **Carrinho**.
3. Cria sessão em `https://ia.setupninja.com.br/session` (persistida em `sessionStorage` como `greta:{productSku}`) e consome respostas via streaming SSE em `/chat` (`agent_mode: "produto"`).
4. Mantém até 15 produtos no IndexedDB (`NinjaChatDB`, store `products`, fallback `localStorage`) e sincroniza o carrinho com a API da Dooca (`https://api-checkout.app.dooca.store/checkout`, `shopid: 174137`, `_dc_cart`, `/action/cart/add`), executando também `frontend_action` (`add_cart`).

# Regras, detalhes e nuances

- **Validação de carrinho:** Trata e exibe mensagens específicas para `OUT_OF_STOCK`, `INSUFFICIENT_STOCK` e `MAX_LIMIT_REACHED`.
- **Produto esgotado:** Quando `isOutOfStock` está ativo, exibe um balão flutuante acima do botão sugerindo ajuda para encontrar alternativas.
- **Telemetria e API global:** Envia `clarity("event", "ai_widget_aberto")` uma vez por sessão e expõe `window.NinjaChat` (alias `window.GretaChat`).
- **Interação com barra fixa:** O botão flutuante (`.ia-fab-wrap` até `640px` ou `.ia-widget-root` acima disso) é movido para cima por `product-action-bar-quando-scroll.js` quando a barra fixa de compra aparece.

## Documentações Relacionadas

- [Barra Fixa De Compra Ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md)
- [Cupom Na Página De Produto](Cupom%20Na%20Página%20De%20Produto.md)
