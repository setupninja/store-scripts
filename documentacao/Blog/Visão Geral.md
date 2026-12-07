# Blog

[Voltar ao índice](../README.md)

## Chamadas para Monte seu PC

Arquivo: `blog/botoes-monte-seu-pc.js`

Em páginas de artigo (`body.page--blog-post`), adiciona duas chamadas para `/monte-seu-pc`:

- um card no final da lista lateral de posts;
- um bloco antes das tags do artigo.

Os links recebem o slug atual em `utm_source`: `blog-{slug}` no card e `blog_tags-{slug}` no bloco. Como o conteúdo pode ser renderizado depois do carregamento inicial, um `MutationObserver` espera os dois pontos de inserção e é desconectado após concluir.

O card divulgado aqui é intencional. Já o script de [Coleções](../Coleções/Visão%20Geral.md#remoção-do-card-monte-seu-pc) remove o produto técnico do fluxo das vitrines comuns.
