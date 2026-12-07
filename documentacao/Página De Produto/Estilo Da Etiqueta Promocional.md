# `product/estilo-tag-promo.js` — Estilo da Etiqueta Promocional

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Personaliza a tag oficial de promoção da plataforma Dooca na página do produto com as cores e textos da campanha ativa.

---

## 🎯 O que ele faz
1. **Localiza a tag nativa:** Procura o elemento `.product-info-content .TA--tag [data-tag="16987"]`.
2. **Aplica os dados de `ACTUAL_PROMOTION`:**
   - Cor de fundo: `ACTUAL_PROMOTION.primaryColor`
   - Cor do texto: `ACTUAL_PROMOTION.tagTextColor` (padrão `#fff`)
   - Texto exibido: `ACTUAL_PROMOTION.title`
   - Tooltip (`title`): `ACTUAL_PROMOTION.tagTitle`
3. **Desliga o observador:** Desconecta o `MutationObserver` assim que estiliza a etiqueta.

---

## ⚙️ Regras e Nuances Importantes
- **Páginas Ativas:** Páginas de produto (não executa na Home `/`).
- **Timeout de segurança:** Encerra a observação após 20 segundos se o produto não possuir a tag configurada no painel.

---

## 🔗 Documentações Relacionadas
- [Mini Banner Informativo](Mini%20Banner%20Informativo.md) — Exibe o banner da mesma campanha `ACTUAL_PROMOTION`.
- [Modal de Oferta](../Scripts%20Globais/Modal%20De%20Oferta.md) — Compartilha as configurações visuais de `ACTUAL_PROMOTION`.
- [Etiqueta Entrega FULL](../Scripts%20Globais/Etiqueta%20Entrega%20Full.md) — Não é aplicada quando esta tag oficial `[data-tag="16987"]` já existe no card.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Fluxo unificado de campanhas promocionais.
