# Propósito

O script `blog/botoes-monte-seu-pc.js` promove a ferramenta **"Monte seu PC"** dentro dos artigos do blog, direcionando leitores para o configurador com rastreamento da origem.

# Como é feito

1. Verifica se existem o elemento `.blog` e a classe `page--blog-post` no `body`.
2. Extrai o slug do artigo pela URL para compor os parâmetros de UTM.
3. Injeta um card extra no final do bloco lateral "Veja Também" (`.blog-filter .blog-filter-item .posts`) com banner e link para `/monte-seu-pc`.
4. Insere uma chamada em texto antes das tags do artigo destacando montagem sob medida, garantia e 15% no PIX, com botão para `/monte-seu-pc`.

# Regras, detalhes e nuances

- **Rastreamento UTM:** O link lateral recebe `?utm_source=blog-{slug}` e o bloco antes das tags recebe `?utm_source=blog_tags-{slug}`.
- **Execução controlada:** Usa `MutationObserver` para aguardar a renderização dos dois pontos de inserção e desconecta o observador assim que ambos são preenchidos.

## Documentações Relacionadas

- [Remover Card Monte Seu PC](../Coleções/Remover%20Card%20Monte%20Seu%20PC.md)
