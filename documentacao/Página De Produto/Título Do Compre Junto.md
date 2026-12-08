# Propósito

O script `product/title-compre-tambem.js` garante que nomes longos de produtos no bloco **"Compre Junto" / "Order Bump"** possam ser lidos por completo ao repousar o cursor sobre eles.

# Como é feito

1. Monitora a página com `MutationObserver` até encontrar `.bagy-buy-together .products-order-bump`.
2. Aguarda 2 segundos (`setTimeout`) para que o widget nativo da plataforma finalize a renderização.
3. Copia o `textContent` para o atributo `title` no produto principal (`.product-main .sc-buy-together .info .title`) e nos produtos complementares (`.product-wrapper-pivot .sc-buy-together .info .title`).

# Regras, detalhes e nuances

- **Páginas ativas:** Só atua em páginas de produto com o widget "Compre Junto" habilitado.
- **Timeout de segurança:** Desconecta o `MutationObserver` logo após localizar o bloco ou ao atingir 60 segundos.

## Documentações Relacionadas

- [Barra Fixa De Compra Ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md)
