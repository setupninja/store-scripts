# Propósito

O script `product/mini-banner-info.js` exibe o mini banner da campanha promocional ativa na área de informações do produto, mantendo um efeito de carregamento (*skeleton*) enquanto a imagem baixa.

# Como é feito

1. No `DOMContentLoaded`, lê `ACTUAL_PROMOTION.productBanner` e monta a URL completa usando `FILE_IMG_PREFIX`.
2. Mantém `#setupHighlightSkeleton` visível até o disparo do `onload` da imagem, quando oculta o skeleton e revela `#setupHighlightLink`.
3. Configura o link de destino para `https://www.setupninja.com.br/promocao?utm_source=product_minibanner`.

# Regras, detalhes e nuances

- **Condição de ativação:** Só executa quando existem `#setupHighlightWrapper` na página e `ACTUAL_PROMOTION.productBanner` definido.
- **Tratamento de erro:** Se a imagem falhar (`onerror`), oculta todo o container `#setupHighlightWrapper` para não exibir imagem quebrada.

## Documentações Relacionadas

- [Estilo Da Etiqueta Promocional](Estilo%20Da%20Etiqueta%20Promocional.md)
- [Modal De Oferta](../Scripts%20Globais/Modal%20De%20Oferta.md)
