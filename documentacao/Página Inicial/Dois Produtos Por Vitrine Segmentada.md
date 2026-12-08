# Propósito

O script `home/2-produtos-por-vitrine-segmentada.js` reconfigura o Owl Carousel das vitrines segmentadas da Página Inicial para controlar quantos produtos são exibidos por linha em cada largura de tela.

# Como é feito

1. No `DOMContentLoaded`, seleciona os 6 carrosséis das linhas Gamer e Completo (Starter, Advanced e Legend):
   - `.vitrine-pcs-gamer-starter .products-tabs-slider`
   - `.vitrine-pcs-gamer-advanced .owl-carousel`
   - `.vitrine-pcs-gamer-legend .owl-carousel`
   - `.vitrine-pcs-completo-starter .products-tabs-slider`
   - `.vitrine-pcs-completo-advanced .owl-carousel`
   - `.vitrine-pcs-completo-legend .owl-carousel`
2. Dispara `destroy.owl.carousel` caso já exista uma instância ativa no elemento.
3. Reinicializa o Owl Carousel com os novos breakpoints de itens por linha.

# Regras, detalhes e nuances

- **Breakpoints aplicados:** até `359px` (**1 produto**), `360px` a `639px` (**2 produtos**), `640px` a `1219px` (**3 produtos**), `1220px` a `1365px` (**4 produtos**) e `1366px+` (**5 produtos**).
- **Dependências:** Exige jQuery (`$`) e o plugin Owl Carousel carregados previamente pelo tema.

## Documentações Relacionadas

- [Vitrines Segmentadas](Vitrines%20Segmentadas.md)
