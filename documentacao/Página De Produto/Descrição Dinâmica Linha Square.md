# `product/desc-dinamica-pc-square.js` — Descrição Dinâmica da Linha Square

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Script exclusivo para os computadores **PC Gamer Square**, trocando dinamicamente as fotos das peças e as cores de destaque conforme a cor selecionada na URL.

---

## 🎯 O que ele faz
1. **Detecta a cor pela URL:** Lê o trecho após `geometric-` (`verde`, `preto`, `branco` ou `amarelo`). Se não encontrar, usa `branco` como padrão.
2. **Atualiza as imagens:** Substitui o `src` das fotos de gabinete, placa de vídeo, placa-mãe, RAM, SSD, fonte, processador e ângulos do gabinete pela variação correspondente.
3. **Aplica cor temática:** Atualiza a cor de destaque dos blocos conforme a variação:
   - Verde: `#1aff00`
   - Preto: `rgb(0, 97, 223)`
   - Branco: `rgb(255, 255, 255)`
   - Amarelo: `#fff000`

---

## ⚙️ Regras e Nuances Importantes
- **Páginas Ativas:** Só executa se a URL contiver `pc-gamer-square` e existir o container `.stpnj-desc-main-div`.
- **Motivo da separação:** A linha Square usa gabinetes geométricos e acabamento visual próprio que não segue o layout da descrição padrão.

---

## 🔗 Documentações Relacionadas
- [Descrição Dinâmica dos Computadores (Versão 2)](Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md) — Usada nos demais modelos de computadores da loja.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Visão geral do fluxo de descrições dinâmicas.
