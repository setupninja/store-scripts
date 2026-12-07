# `product/ia-widget.js` — Assistente de Inteligência Artificial (Satoshi)

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Widget de chat com Inteligência Artificial (**Satoshi**) encapsulado em Shadow DOM (`#ninja-chat-host`) para tirar dúvidas técnicas, recomendar produtos e adicionar itens direto ao carrinho na página de produto.

---

## 🎯 O que ele faz
1. **Identifica o contexto do produto:** Lê SKU, `product_id`, `variation_id`, nome e status de estoque a partir de atributos `data-*` do `<script>`, `window.NINJA_CHAT_CONFIG` (ou `GRETA_CHAT_CONFIG`), `window.dooca.product`, `.NETREVIEWS_PRODUCT_STARS`, meta tags ou `#form-add-cart`.
2. **Atendimento via streaming (SSE):** Cria sessão em `https://ia.setupninja.com.br/session` (armazenada no `sessionStorage` em `greta:{productSku}`) e envia mensagens para `/chat` com `agent_mode: "produto"`.
3. **Cards, galeria e ações:** Renderiza respostas em Markdown com destaques, botões de resposta rápida, galeria de fotos com *lightbox* e cards de produtos (com selo *"Melhor escolha"*, UTMs `utm_source=widget_ia` e `utm_medium=product_card_ai_widget` e botão de compra).
4. **Barra lateral (Histórico e Carrinho):**
   - **Histórico:** Salva até 15 produtos vistos/recomendados no IndexedDB (`NinjaChatDB`, store `products`, com fallback em `localStorage`).
   - **Carrinho integrado:** Sincroniza com a API de checkout da Dooca (`https://api-checkout.app.dooca.store/checkout`, `shopid: 174137`), permitindo adicionar, alterar quantidade e remover itens validando estoque e limite máximo.
5. **Ações do assistente:** Executa `frontend_action` (`add_cart`) enviada pela IA para adicionar a variação recomendada diretamente ao carrinho.

---

## ⚙️ Regras e Nuances Importantes
- **Produto esgotado:** Quando `isOutOfStock` está ativo, exibe um balão flutuante acima do botão convidando o cliente a buscar alternativas com a IA.
- **Telemetria Clarity:** Dispara `clarity("event", "ai_widget_aberto")` uma única vez por sessão ao abrir o chat.
- **API Global:** Expõe `window.NinjaChat` (e alias `window.GretaChat`) com os métodos `init`, `setProductSku`, `open`, `close`, `updateConfig`, `addCart`, `registerFrontendAction` e `getInstance`.
- **Posicionamento com a barra fixa:** Quando a barra de compra no rodapé sobe, ela desloca o botão flutuante do assistente (`.ia-fab-wrap` no mobile `<= 640px` ou `.ia-widget-root` no desktop) para cima.

---

## 🔗 Documentações Relacionadas
- [Barra Fixa de Compra ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md) — Ajusta a altura inferior do botão deste assistente quando a barra fixa aparece.
- [Cupom na Página de Produto](Cupom%20Na%20Página%20De%20Produto.md) — Também opera sobre o token `_dc_cart` e a API de checkout da Dooca.
