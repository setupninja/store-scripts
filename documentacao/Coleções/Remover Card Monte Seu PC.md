# Propósito

O script `collection/remover-monte-seu-pc-card.js` remove o card do produto **"Monte seu PC"** das vitrines de computadores prontos nas páginas de coleção.

# Como é feito

1. Observa a renderização da grade de produtos com `MutationObserver`.
2. Procura títulos (`.product-card .product-title p.text`) que contenham o texto `"MONTE SEU PC:"`.
3. Localiza a coluna pai (`.col-6`) correspondente e a remove do DOM com `.remove()`.

# Regras, detalhes e nuances

- **Motivo de negócio:** O "Monte seu PC" é cadastrado como produto no catálogo para viabilizar o fluxo de pedido do configurador, mas não deve ser exibido como um computador pronto de preço fixo nas listagens comuns.
- **Encerramento:** Desconecta o observador assim que remove o card ou ao atingir o limite de segurança de 20 segundos.

## Documentações Relacionadas

- [Botões Monte Seu PC](../Blog/Botões%20Monte%20Seu%20PC.md)
