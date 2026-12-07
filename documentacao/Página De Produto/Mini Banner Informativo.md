# `product/mini-banner-info.js` — Mini Banner Informativo

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Carrega o mini banner da campanha promocional ativa na área de informações do produto, com *skeleton loading* durante o download da imagem.

---

## 🎯 O que ele faz
1. **Monta a URL do banner:** Combina `FILE_IMG_PREFIX` com `ACTUAL_PROMOTION.productBanner`.
2. **Skeleton Loader:** Mantém `#setupHighlightSkeleton` visível até a imagem terminar de carregar.
3. **Exibição ou fallback:**
   - No `onload`: oculta o skeleton e exibe `#setupHighlightLink`.
   - No `onerror`: oculta `#setupHighlightWrapper` para não exibir imagem quebrada.
4. **Link com UTM:** Aponta para `https://www.setupninja.com.br/promocao?utm_source=product_minibanner`.

---

## ⚙️ Regras e Nuances Importantes
- **Condição de execução:** Roda no `DOMContentLoaded` somente quando `#setupHighlightWrapper` existe na página e `ACTUAL_PROMOTION.productBanner` está definido.

---

## 🔗 Documentações Relacionadas
- [Estilo da Etiqueta Promocional](Estilo%20Da%20Etiqueta%20Promocional.md) — Tag oficial da mesma campanha ativa em `ACTUAL_PROMOTION`.
- [Modal de Oferta](../Scripts%20Globais/Modal%20De%20Oferta.md) — Modal de saída que também usa `ACTUAL_PROMOTION`.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Fluxo unificado de campanhas promocionais.
