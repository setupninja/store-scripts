# `collection/remover-banner-computadores-em-game_label.js` — Remover Banner em Filtro de Jogos

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Oculta os banners e carrosséis genéricos da página `/computadores` quando o usuário chega com filtro de jogos (`game_label=`) ativo.

---

## 🎯 O que ele faz
1. **Verifica a URL:** Só executa na rota `/computadores` quando existe o parâmetro `game_label=`.
2. **Injeta CSS de ocultação:** Esconde `.collection-banner` e `.custom-carousel-general-container` com `display: none !important`.
3. **Ajusta o espaçamento:** Aplica `padding-top: 30px !important` na área da coleção.
4. **Auto-limpeza:** Remove a própria tag `<script>` do DOM logo após aplicar o estilo.

---

## 🔗 Documentações Relacionadas
- [Banner Dinâmico Bora Jogar O Quê?](Banner%20Dinâmico%20Bora%20Jogar%20O%20Quê.md) — Banner exibido no lugar dos banners ocultados por este script.
- [Quiz Bora Jogar O Quê?](../Página%20Inicial/Quiz%20Bora%20Jogar%20O%20Quê.md) — Origem do parâmetro `game_label`.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Fluxo de recomendação por jogos.
