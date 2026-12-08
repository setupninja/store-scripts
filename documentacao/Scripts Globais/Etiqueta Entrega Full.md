# Propósito

O script `all/tag-full.js` adiciona uma etiqueta verde **"Entrega FULL"** nos cards de produtos elegíveis quando o visitante está com a entrega rápida habilitada.

# Como é feito

1. Após o `DOMContentLoaded`, percorre todos os elementos `.product-card` da página.
2. Localiza o container `.product-image .product-tags` dentro de cada card.
3. Insere a tag `#entrega-full-tag` no canto superior direito com espaçamentos inline ajustados pela largura da tela (`>= 1200`, `<= 425`, `<= 767`, `<= 1199`).
4. Configura o clique na etiqueta para redirecionar para `https://www.setupninja.com.br/entrega-full-rj`.

# Regras, detalhes e nuances

- **Condição de ativação:** Só executa se `localStorage.getItem("habilitado-full") === "true"` ou se a URL atual contiver `utm_source=full`.
- **Exclusão de PCs Gamer:** Ignora qualquer card cujo atributo `data-product-name` contenha `"pc gamer"` (`/\bpc\s*gamer\b/i`).
- **Prevenção de duplicidade e conflito:** Não insere a etiqueta se o card já tiver `#entrega-full-tag` ou a tag oficial da plataforma `[data-tag="16987"]`.
- **Isolamento do clique:** Usa `event.stopPropagation()` e `event.preventDefault()` para que o clique leve à página de entrega full sem abrir o produto do card.

## Documentações Relacionadas

- [Estilo Da Etiqueta Promocional](../Página%20De%20Produto/Estilo%20Da%20Etiqueta%20Promocional.md)
