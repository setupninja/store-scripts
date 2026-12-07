# `home/bora-jogar-o-que.js` — Quiz "Bora Jogar O Quê?"

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Assistente interativo em 3 passos na Página Inicial (`/`) que recomenda o computador ideal de acordo com os jogos escolhidos, o orçamento e o formato do setup.

---

## 🎯 Como Funciona (3 Passos)
1. **Passo 1 — Escolha dos Jogos:**
   - Carrossel horizontal sem barra de rolagem visível (`scrollbar-width: none`) com 8 jogos (*Battlefield 6, Warzone, GTA V, CS: 2, Valorant, Fortnite, League of Legends, Free Fire*).
   - Suporta clique, arraste com mouse (*drag*), toque (*swipe*) e setas laterais. Exige pelo menos 1 jogo selecionado.
2. **Passo 2 — Faixa de Preço:**
   - Slider com mínimo e máximo baseados em `CATEGORIES_PRICES.computadores`, já aplicando o desconto de 15% no PIX (`* 0.85`).
3. **Passo 3 — Formato do Setup:**
   - **Setup Completo** (`/setup-gamer-completo`), **CPU Gamer** (`/pc-gamer`) ou **Ambos** (`/computadores`).

---

## ⚙️ Regras e Nuances Importantes
- **Interseção pelo jogo mais pesado:** Se o cliente escolher mais de um jogo, o script calcula os requisitos mínimos capazes de rodar o mais exigente da seleção.
- **Mapeamento de features da Dooca:** Converte processadores e placas de vídeo compatíveis em `feature-56055` (CPU) e `feature-56095` (GPU).
- **Redirecionamento:** Abre uma nova aba com preço máximo convertido (`Math.round(valor / 0.85) + 5`), filtros de hardware, ordenação por preço (`sort=price`) e o parâmetro `game_label=...`.

---

## 🔗 Documentações Relacionadas
- [Banner Dinâmico Bora Jogar O Quê?](../Coleções/Banner%20Dinâmico%20Bora%20Jogar%20O%20Quê.md) — Lê `game_label` e monta o banner de jogos na página de destino.
- [Remover Banner em Filtro de Jogos](../Coleções/Remover%20Banner%20Em%20Filtro%20De%20Jogos.md) — Esconde os banners padrão quando `game_label` está ativo.
- [Filtro Técnico de Computadores](Filtro%20Técnico%20De%20Computadores.md) — Filtro alternativo na Home por peças específicas.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Fluxo completo de recomendação por jogos.
