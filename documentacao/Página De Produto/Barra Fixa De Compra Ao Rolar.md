# `product/product-action-bar-quando-scroll.js` — Barra Fixa de Compra ao Rolar

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Exibe uma barra fixa no rodapé com preço original, valor no PIX, parcelamento e botão "Comprar" sempre que o bloco principal de compra sai da área visível durante a rolagem.

---

## 🎯 O que ele faz
1. **Captura os valores do produto:** Lê preço riscado, valor final no PIX e parcelas sem juros dentro de `#form-add-cart`.
2. **Injeta a barra fixa:** Cria `.alternative-pd-style` dentro do formulário `#form-add-cart`, mantendo a submissão nativa da loja.
3. **Monitora visibilidade com `IntersectionObserver`:**
   - Bloco principal (`.product-info .product-info-content`) visível: barra recolhida (`bottom: -400px`).
   - Bloco principal fora da tela: barra sobe (`bottom: -1px`).
4. **Evita sobreposição com botões flutuantes:** Quando a barra sobe, empurra para cima o botão `.setup-ninja-fab` e também o botão do assistente de IA dentro de `#ninja-chat-host` (`.ia-fab-wrap` até `640px` ou `.ia-widget-root` acima disso), com até 5 tentativas (`CHAT_RETRY_DELAY_MS = 1000`) caso o widget ainda esteja carregando.
5. **Feedback no clique:** Mostra spinner de carregamento por 4 segundos (`BUY_COOLDOWN_MS`) após o clique em "Comprar".

---

## ⚙️ Regras e Nuances Importantes
- **Páginas Ativas:** Não executa na Home (`window.location.pathname === "/"`).
- **Espaço no rodapé:** Adiciona `padding-bottom` ao `footer.footer` igual à altura da barra + `30px` (fallback `65 + 30 = 95px`) para que a barra não cubra links do rodapé.
- **Observer de DOM:** Se `.product-info .product-info-content` ainda não existir no carregamento, aguarda via `MutationObserver` por até 10 segundos.

---

## 🔗 Documentações Relacionadas
- [Descrição Dinâmica dos Computadores (Versão 2)](Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md) — Conteúdo extenso abaixo da dobra onde esta barra mantém o botão de compra acessível.
- [Assistente de Inteligência Artificial](Assistente%20De%20Inteligência%20Artificial.md) — Tem a posição do seu botão flutuante ajustada dinamicamente por esta barra.
- [Cupom na Página de Produto](Cupom%20Na%20Página%20De%20Produto.md) — Complementa o fluxo de compra na mesma página.
- [Título do Compre Junto](Título%20Do%20Compre%20Junto.md) — Outro utilitário de conversão na página de produto.
