# Propósito

O script `home/bora-jogar-o-que.js` cria um assistente em 3 passos na Página Inicial (`/`) que recomenda computadores compatíveis com os jogos escolhidos, o orçamento máximo no PIX e o formato do setup.

# Como é feito

1. **Passo 1 (Jogos):** Renderiza um carrossel horizontal sem barra de rolagem visível (`scrollbar-width: none`) com 8 jogos (*Battlefield 6, Warzone, GTA V, CS: 2, Valorant, Fortnite, League of Legends, Free Fire*), com suporte a clique, arraste, toque e setas.
2. **Passo 2 (Preço):** Cria um slider de orçamento com mínimo e máximo calculados a partir de `CATEGORIES_PRICES.computadores`, aplicando 15% de desconto (`* 0.85`).
3. **Passo 3 (Formato):** Permite escolher entre **Setup Completo** (`/setup-gamer-completo`), **CPU Gamer** (`/pc-gamer`) ou **Ambos** (`/computadores`).
4. Converte os requisitos do jogo mais exigente selecionado para os filtros da Dooca (`feature-56055` para CPU e `feature-56095` para GPU) e abre a URL final em nova aba.

# Regras, detalhes e nuances

- **Seleção mínima:** Exige ao menos 1 jogo selecionado antes de avançar para os passos seguintes.
- **Cálculo pelo jogo mais pesado:** Quando vários jogos são marcados, o script faz a interseção usando os requisitos do título mais exigente da seleção.
- **Conversão de preço na URL:** Envia `price_max` convertido de volta para o preço cheio (`Math.round(valor / 0.85) + 5`), além de `sort=price` e `game_label=...`.

## Documentações Relacionadas

- [Banner Dinâmico Bora Jogar O Quê?](../Coleções/Banner%20Dinâmico%20Bora%20Jogar%20O%20Quê.md)
- [Remover Banner Em Filtro De Jogos](../Coleções/Remover%20Banner%20Em%20Filtro%20De%20Jogos.md)
- [Filtro Técnico De Computadores](Filtro%20Técnico%20De%20Computadores.md)
