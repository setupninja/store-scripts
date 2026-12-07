# `collection/remover-monte-seu-pc-card.js` — Remover Card "Monte Seu PC"

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Remove o card do produto **"Monte seu PC"** das vitrines de computadores prontos nas páginas de coleção.

---

## 🎯 O que ele faz
1. **Monitora a grade de produtos:** Usa `MutationObserver` para acompanhar a renderização dos cards.
2. **Identifica o card pelo título:** Quando encontra um título (`.product-card .product-title p.text`) contendo `"MONTE SEU PC:"`, localiza a coluna pai (`.col-6`) e a remove do DOM.
3. **Encerra a observação:** Desconecta o observador após remover o card ou ao atingir o limite de segurança de 20 segundos.

---

## ⚙️ Regras e Nuances Importantes
- **Motivo:** O "Monte seu PC" precisa existir como produto no catálogo para integrar o fluxo de pedidos, mas não deve aparecer misturado aos PCs pré-montados com preço fixo.

---

## 🔗 Documentações Relacionadas
- [Botões Monte Seu PC](../Blog/Botões%20Monte%20Seu%20PC.md) — Divulgação intencional da ferramenta dentro dos artigos do blog.
