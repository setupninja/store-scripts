# Propósito

O script `all/modal-offer.js` implementa o Web Component `<offer-modal>` para exibir uma oferta relâmpago com desconto no PIX quando o visitante em desktop demonstra intenção de sair da loja.

# Como é feito

1. Encapsula HTML e CSS em um Shadow DOM dentro do custom element `offer-modal`.
2. Consome as variáveis globais `ACTUAL_PROMOTION`, `MODAL_POPUP_PRODUCTS` e `FILE_IMG_PREFIX` para aplicar imagem de fundo, cor base, logo da campanha e sortear um produto ativo (`on !== false`).
3. Escuta o evento `mouseleave` no `document` e abre o modal quando o cursor sai pelo topo (`event.clientY <= 0` ou `!event.relatedTarget`).
4. Calcula e exibe o preço original (`pc`), percentual de desconto e valor à vista no PIX (`p * 0.85`), anexando `?utm_source=modal-oferta` à URL do produto.

# Regras, detalhes e nuances

- **Tempo mínimo na página:** O gatilho de saída só é habilitado após **120 segundos** (`120000ms`); saídas anteriores são ignoradas.
- **Restrição de tela:** Não abre em viewports menores ou iguais a `900px` (`window.innerWidth <= 900`).
- **Frequência por sessão:** Ao abrir, grava `sessionStorage.setItem("modal_offer_shown", "true")` e remove o listener de `mouseleave`, exibindo no máximo uma vez por sessão.
- **Clique no modal:** Clicar em qualquer ponto da área `.content` (exceto no botão `#close-modal` ou `.close-pop-up`) redireciona na mesma aba (`window.location.href`) para o produto sorteado.

## Documentações Relacionadas

- [Estilo Da Etiqueta Promocional](../Página%20De%20Produto/Estilo%20Da%20Etiqueta%20Promocional.md)
- [Mini Banner Informativo](../Página%20De%20Produto/Mini%20Banner%20Informativo.md)
