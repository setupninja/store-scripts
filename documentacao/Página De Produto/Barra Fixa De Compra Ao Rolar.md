# Propósito

O script `product/product-action-bar-quando-scroll.js` mantém o preço e o botão **"Comprar"** sempre acessíveis em uma barra fixa no rodapé quando o usuário rola a página do produto para além do bloco principal de compra.

# Como é feito

1. Captura preço riscado, valor no PIX e parcelas sem juros dentro de `#form-add-cart`.
2. Injeta a barra `.alternative-pd-style` dentro de `#form-add-cart`, preservando o envio nativo do formulário.
3. Usa `IntersectionObserver` sobre `.product-info .product-info-content` para recolher a barra (`bottom: -400px`) quando o bloco principal está visível e exibi-la (`bottom: -1px`) quando sai da tela.
4. Ao subir a barra, empurra para cima o botão `.setup-ninja-fab` e o botão do widget de IA dentro de `#ninja-chat-host` (`.ia-fab-wrap` até `640px` ou `.ia-widget-root` acima disso), com até 5 tentativas (`CHAT_RETRY_DELAY_MS = 1000`).

# Regras, detalhes e nuances

- **Páginas ativas:** Não executa na Home (`window.location.pathname === "/"`).
- **Espaçamento do rodapé:** Aplica `padding-bottom` em `footer.footer` equivalente à altura da barra + `30px` (fallback `65 + 30 = 95px`) para não cobrir links do rodapé.
- **Cooldown no clique:** Exibe spinner de carregamento por 4 segundos (`BUY_COOLDOWN_MS`) após o clique em "Comprar".

## Documentações Relacionadas

- [Assistente De Inteligência Artificial](Assistente%20De%20Inteligência%20Artificial.md)
- [Descrição Dinâmica Dos Computadores Versão 2](Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md)
- [Cupom Na Página De Produto](Cupom%20Na%20Página%20De%20Produto.md)
