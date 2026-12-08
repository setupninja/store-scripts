# Propósito

O script `product/estilo-tag-promo.js` personaliza a etiqueta oficial de promoção da plataforma Dooca na página do produto com as cores, texto e tooltip da campanha ativa.

# Como é feito

1. Monitora o DOM via `MutationObserver` até localizar `.product-info-content .TA--tag [data-tag="16987"]`.
2. Aplica os valores de `ACTUAL_PROMOTION` no elemento: cor de fundo (`primaryColor`), cor do texto (`tagTextColor`, fallback `#fff`), texto (`title`) e tooltip (`tagTitle`).
3. Desconecta o observador assim que a estilização é aplicada.

# Regras, detalhes e nuances

- **Páginas ativas:** Não executa na Home (`/`).
- **Timeout de segurança:** Encerra o `MutationObserver` após 20 segundos caso o produto não possua a tag `[data-tag="16987"]` configurada no painel.

## Documentações Relacionadas

- [Mini Banner Informativo](Mini%20Banner%20Informativo.md)
- [Modal De Oferta](../Scripts%20Globais/Modal%20De%20Oferta.md)
- [Etiqueta Entrega Full](../Scripts%20Globais/Etiqueta%20Entrega%20Full.md)
