# `home/2-produtos-por-vitrine-segmentada.js` — Dois Produtos por Vitrine Segmentada

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Reconfigura o Owl Carousel das vitrines segmentadas da Página Inicial para controlar quantos produtos aparecem por linha em cada tamanho de tela.

---

## 🎯 O que ele faz
1. **Seleciona os carrosséis:** Busca os sliders Starter, Advanced e Legend nas linhas Gamer e Completo:
   - `.vitrine-pcs-gamer-starter .products-tabs-slider`
   - `.vitrine-pcs-gamer-advanced .owl-carousel`
   - `.vitrine-pcs-gamer-legend .owl-carousel`
   - `.vitrine-pcs-completo-starter .products-tabs-slider`
   - `.vitrine-pcs-completo-advanced .owl-carousel`
   - `.vitrine-pcs-completo-legend .owl-carousel`
2. **Reinicia instâncias antigas:** Dispara `destroy.owl.carousel` antes de aplicar a nova configuração para evitar duplicidade.
3. **Define os breakpoints:**
   - Até `359px`: **1 produto**
   - `360px` a `639px`: **2 produtos**
   - `640px` a `1219px`: **3 produtos**
   - `1220px` a `1365px`: **4 produtos**
   - `1366px+`: **5 produtos**

---

## ⚙️ Regras e Nuances Importantes
- **Dependências:** Exige jQuery (`$`) e Owl Carousel carregados previamente pelo tema.
- **Execução:** Roda no `DOMContentLoaded`.

---

## 🔗 Documentações Relacionadas
- [Vitrines Segmentadas](Vitrines%20Segmentadas.md) — Script principal que controla as abas, fundos e navegação dessas vitrines.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Visão do fluxo conjunto das vitrines na Home.
