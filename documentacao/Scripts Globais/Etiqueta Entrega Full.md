# `all/tag-full.js` — Etiqueta "Entrega FULL"

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Insere dinamicamente uma etiqueta verde com o texto **"Entrega FULL"** no canto dos cards de produtos elegíveis.

---

## 🎯 O que ele faz
1. Percorre todos os elementos `.product-card` da página após o `DOMContentLoaded`.
2. Localiza o container de tags da imagem do produto (`.product-image .product-tags`).
3. Insere a tag `#entrega-full-tag` no canto superior direito, que redireciona para `/entrega-full-rj` ao ser clicada.

---

## ⚙️ Regras e Nuances Importantes
- **Condição de ativação:** Só executa se `localStorage.getItem("habilitado-full") === "true"` **ou** se a URL contiver `utm_source=full`.
- **Exceção para PC Gamer:** Ignora produtos cujo atributo `data-product-name` contenha `"pc gamer"` (`/\bpc\s*gamer\b/i`).
- **Prevenção de duplicidade:** Não insere a etiqueta se o card já tiver `#entrega-full-tag` ou a tag oficial de campanha da plataforma (`[data-tag="16987"]`).
- **Comportamento do clique:** Usa `event.stopPropagation()` e `event.preventDefault()` para abrir `/entrega-full-rj` sem acionar o link padrão do card do produto.
- **Responsividade inline:** Ajusta `padding` e `font-weight` inline conforme a largura da tela (`>= 1200`, `<= 425`, `<= 767`, `<= 1199`).

---

## 🔗 Documentações Relacionadas
- [Estilo da Etiqueta Promocional](../Página%20De%20Produto/Estilo%20Da%20Etiqueta%20Promocional.md) — Tag oficial `[data-tag="16987"]` que tem prioridade sobre a etiqueta FULL.
