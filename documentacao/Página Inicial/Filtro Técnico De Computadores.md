# `home/filtro-pcs.js` — Filtro Técnico de Computadores

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Filtro técnico na Página Inicial com 4 seletores interdependentes: **Placa de Vídeo**, **Processador**, **Memória RAM** e **Armazenamento**.

---

## 🎯 O que ele faz
1. **Lê o catálogo:** Consome os produtos da variável global `PCS_BAGY_DATA`.
2. **Preenche os seletores:** Extrai as opções reais cadastradas para GPU (`56095`), CPU (`56055`), Memória RAM (`54172`) e Armazenamento (`54143`).
3. **Filtro cruzado em tempo real:** Ao selecionar qualquer peça, recalcula os outros 3 seletores para listar apenas combinações que realmente existem no catálogo.
4. **Busca direcionada:** Ao clicar em "BUSCAR", redireciona para `/computadores` com os parâmetros `feature-...` selecionados.

---

## ⚙️ Regras e Nuances Importantes
- **Trava de execução:** Usa `window.fltpc02ii = true` para evitar injeção duplicada.
- **Carregamento sob demanda:** Só processa os dados quando o usuário interage com um dos seletores pela primeira vez, evitando peso extra na abertura da página.
- **Destaques e ordenação:** Marca peças recomendadas com `"🔥"` e ordena CPUs por família (Ryzen antes de Intel) e memórias/SSDs por capacidade numérica.
- **Limpeza rápida:** Inclui botão "Limpar opções" para resetar os 4 campos.

---

## 🔗 Documentações Relacionadas
- [Quiz Bora Jogar O Quê?](Quiz%20Bora%20Jogar%20O%20Quê.md) — Alternativa guiada por jogos na mesma Página Inicial.
- [Vitrines Segmentadas](Vitrines%20Segmentadas.md) — Vitrines exibidas na Home logo abaixo dos filtros.
- [Botão Limpar Filtros](../Coleções/Botão%20Limpar%20Filtros.md) — Feature flag desativada nas páginas de coleção.
