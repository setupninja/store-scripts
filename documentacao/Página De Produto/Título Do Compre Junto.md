# `product/title-compre-tambem.js` — Título do "Compre Junto"

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Copia o nome completo dos produtos do bloco **"Compre Junto" / "Order Bump"** para o atributo `title`, permitindo ler títulos longos cortados pelo layout ao passar o mouse.

---

## 🎯 O que ele faz
1. **Monitora o bloco:** Usa `MutationObserver` até encontrar `.bagy-buy-together .products-order-bump`.
2. **Aguarda renderização:** Espera 2 segundos (`setTimeout`) para garantir que o widget nativo da Bagy/Dooca finalizou a montagem.
3. **Aplica `title`:** Copia `textContent` para o atributo `title` no produto principal (`.product-main .sc-buy-together .info .title`) e nos complementares (`.product-wrapper-pivot .sc-buy-together .info .title`).

---

## ⚙️ Regras e Nuances Importantes
- **Páginas Ativas:** Roda apenas em páginas de produto com "Compre Junto" ativo.
- **Encerramento:** Desconecta o `MutationObserver` logo após encontrar o bloco ou após 60 segundos de segurança.

---

## 🔗 Documentações Relacionadas
- [Barra Fixa de Compra ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md) — Outro utilitário focado em conversão na página de produto.
