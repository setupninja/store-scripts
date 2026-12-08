# Propósito

O script `collection/banner-dinamico-bora-jogar-o-que.js` substitui o banner padrão da coleção `/computadores` por um banner temático com os jogos escolhidos pelo cliente no quiz da Home.

# Como é feito

1. Lê o parâmetro `game_label` da query string na rota `/computadores`.
2. Remove o conteúdo padrão de `.collection-banner .container-fluid` e injeta o banner customizado.
3. Monta uma colagem horizontal com imagens dos jogos selecionados inclinadas em 15 graus (`skewX`) e gera o título dinâmico (ex.: *"PCs GAMER PARA CS:2 E VALORANT"*).
4. Monitora `.collection-content` via `MutationObserver` para rolar a página suavemente até a grade de produtos assim que carregar.

# Regras, detalhes e nuances

- **Slugs suportados:** `cs` (CS:2), `fortnite`, `valorant`, `gta` (GTA V), `bf6` (Battlefield 6), `cod` (Warzone), `lol` (League of Legends) e `freefire`.
- **Ajuste de bordas:** Aplica classes como `hide-corner` ou `single-hide-corner` para impedir que o corte diagonal vaze fora do container.
- **Timeout do Observer:** Desconecta o `MutationObserver` assim que realiza a rolagem ou após o limite de 10 segundos.

## Documentações Relacionadas

- [Quiz Bora Jogar O Quê?](../Página%20Inicial/Quiz%20Bora%20Jogar%20O%20Quê.md)
- [Remover Banner Em Filtro De Jogos](Remover%20Banner%20Em%20Filtro%20De%20Jogos.md)
