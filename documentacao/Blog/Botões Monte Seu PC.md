# `blog/botoes-monte-seu-pc.js` — Botões "Monte Seu PC" no Blog

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Insere chamadas promocionais para a ferramenta **"Monte seu PC"** dentro dos artigos do blog da loja.

---

## 🎯 O que ele faz
1. **No feed lateral ("Veja Também"):** Adiciona um card extra no final da lista (`.blog-filter .blog-filter-item .posts`) com banner e link direto para `/monte-seu-pc`.
2. **Antes das Tags do Post:** Insere uma caixa destacando montagem sob medida, garantia e 15% de desconto no PIX, com botão para `/monte-seu-pc`.

---

## ⚙️ Regras e Nuances Importantes
- **Páginas Ativas:** Só executa quando existe o elemento `.blog` e o `body` possui a classe `page--blog-post`.
- **Rastreamento UTM:** Os links gerados incluem automaticamente o slug do artigo atual:
  - Feed lateral: `?utm_source=blog-{slug}`
  - Bloco antes das tags: `?utm_source=blog_tags-{slug}`
- **MutationObserver com desconexão automática:** Observa o carregamento dos elementos do blog e se desconecta assim que os dois blocos são inseridos.

---

## 🔗 Documentações Relacionadas
- [Remover Card Monte Seu PC](../Coleções/Remover%20Card%20Monte%20Seu%20PC.md) — Oculta o produto "Monte seu PC" da grade comum de computadores nas coleções.
