# Propósito

O script `collection/remover-banner-computadores-em-game_label.js` oculta os banners e carrosséis genéricos da página `/computadores` quando o usuário chega com filtro por jogos ativo.

# Como é feito

1. Verifica se a rota atual é `/computadores` e se a URL contém `game_label=`.
2. Injeta CSS com `display: none !important` para `.collection-banner` e `.custom-carousel-general-container`.
3. Define `padding-top: 30px !important` na área da coleção para ajustar o espaçamento do banner de jogos.
4. Remove a própria tag `<script>` do DOM logo após injetar o estilo.

# Regras, detalhes e nuances

- **Escopo restrito:** Só atua quando `game_label=` está presente na URL; em navegações normais de `/computadores`, mantém os banners originais visíveis.

## Documentações Relacionadas

- [Banner Dinâmico Bora Jogar O Quê?](Banner%20Dinâmico%20Bora%20Jogar%20O%20Quê.md)
- [Quiz Bora Jogar O Quê?](../Página%20Inicial/Quiz%20Bora%20Jogar%20O%20Quê.md)
