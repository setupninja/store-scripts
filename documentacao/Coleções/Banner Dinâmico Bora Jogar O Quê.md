# `collection/banner-dinamico-bora-jogar-o-que.js` — Banner Dinâmico "Bora Jogar O Quê?"

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Substitui o banner padrão da página `/computadores` por uma colagem dinâmica dos jogos selecionados pelo cliente no quiz da Página Inicial.

---

## 🎯 O que ele faz
1. **Lê os jogos da URL:** Captura o parâmetro `?game_label=...` na rota `/computadores`.
2. **Substitui o banner padrão:** Remove `.collection-banner .container-fluid` e injeta o banner customizado.
3. **Colagem com corte diagonal:** Renderiza as imagens dos jogos escolhidos lado a lado com inclinação de 15 graus (`skewX`).
4. **Título dinâmico:** Gera um título contextualizado com os jogos ativos (ex.: *"PCs GAMER PARA CS:2 E VALORANT"*).
5. **Rolagem automática:** Quando `.collection-content` termina de carregar, rola suavemente até a grade de produtos.

---

## ⚙️ Regras e Nuances Importantes
- **Slugs suportados:** `cs` (CS:2), `fortnite`, `valorant`, `gta` (GTA V), `bf6` (Battlefield 6), `cod` (Warzone), `lol` (League of Legends) e `freefire`.
- **Tratamento de bordas:** Aplica classes (`hide-corner` ou `single-hide-corner`) para impedir que o corte diagonal vaze fora da moldura.
- **Timeout do Observer:** Desconecta o `MutationObserver` assim que encontra o conteúdo ou após no máximo 10 segundos.

---

## 🔗 Documentações Relacionadas
- [Quiz Bora Jogar O Quê?](../Página%20Inicial/Quiz%20Bora%20Jogar%20O%20Quê.md) — Ferramenta da Home que gera a URL com `game_label`.
- [Remover Banner em Filtro de Jogos](Remover%20Banner%20Em%20Filtro%20De%20Jogos.md) — Oculta os banners e carrosséis genéricos para destacar este banner.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Visão completa do fluxo de recomendação por jogos.
