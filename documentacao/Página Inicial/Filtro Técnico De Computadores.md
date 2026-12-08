# Propósito

O script `home/filtro-pcs.js` disponibiliza na Página Inicial um filtro técnico com 4 seletores interdependentes (**Placa de Vídeo**, **Processador**, **Memória RAM** e **Armazenamento**) para buscar computadores por configuração exata.

# Como é feito

1. Consome os dados pré-carregados na variável global `PCS_BAGY_DATA`.
2. Extrai e popula as opções reais de GPU (`56095`), CPU (`56055`), Memória RAM (`54172`) e Armazenamento (`54143`).
3. A cada seleção feita em um dos campos, recalcula os outros 3 seletores em tempo real para exibir apenas peças que existem combinadas no catálogo.
4. Ao clicar em **"BUSCAR"**, monta a URL `/computadores?feature-...=...` com os filtros escolhidos e redireciona o usuário.

# Regras, detalhes e nuances

- **Trava de duplicidade:** Define `window.fltpc02ii = true` para evitar que o componente seja injetado mais de uma vez.
- **Processamento sob demanda:** Só processa o catálogo na primeira interação com os seletores, evitando impacto no carregamento inicial da Home.
- **Ordenação e destaque:** Ordena CPUs por família (Ryzen antes de Intel), memórias/SSDs por capacidade numérica e destaca peças recomendadas com `"🔥"`.
- **Limpeza:** O botão "Limpar opções" restaura os 4 seletores ao estado inicial.

## Documentações Relacionadas

- [Quiz Bora Jogar O Quê?](Quiz%20Bora%20Jogar%20O%20Quê.md)
- [Botão Limpar Filtros](../Coleções/Botão%20Limpar%20Filtros.md)
