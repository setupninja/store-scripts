# Documentação dos Scripts da Loja

Este é o ponto de entrada da documentação dos scripts front-end da Setup Ninja. O código está organizado pela área da loja em que cada script atua.

## Áreas

- [Scripts Globais](Scripts%20Globais/Visão%20Geral.md): notificações, histórico de perguntas, modal de oferta e selo Entrega FULL.
- [Blog](Blog/Visão%20Geral.md): chamadas para o fluxo Monte seu PC.
- [Coleções](Coleções/Visão%20Geral.md): filtros, banners por jogo e limpeza da grade de produtos.
- [Página Inicial](Página%20Inicial/Visão%20Geral.md): quiz por jogos, filtro técnico e vitrines segmentadas.
- [Página de Produto](Página%20de%20Produto/Visão%20Geral.md): descrição dinâmica, cupom, IA, visualização 3D, compra e perguntas e respostas.
- [Fluxos Integrados](Fluxos%20Integrados/Visão%20Geral.md): como scripts de áreas diferentes trabalham juntos.

## Convenções

- Cada documento informa onde o script atua, suas dependências, dados persistidos e situações em que ele não faz nada.
- Os nomes entre crases são seletores, chaves de armazenamento, parâmetros de URL, variáveis globais ou caminhos reais do código.
- Os scripts minificados são documentados pelo comportamento observado. Para manutenção, use a versão legível quando ela existir.
- `collection/botao-limpar-filtros.js` está vazio e não executa código.

## Inventário

| Área | Scripts | Documento |
|---|---:|---|
| Global | 4 | [Scripts Globais](Scripts%20Globais/Visão%20Geral.md) |
| Blog | 1 | [Blog](Blog/Visão%20Geral.md) |
| Coleções | 4 | [Coleções](Coleções/Visão%20Geral.md) |
| Página Inicial | 4 | [Página Inicial](Página%20Inicial/Visão%20Geral.md) |
| Página de Produto | 12 | [Página de Produto](Página%20de%20Produto/Visão%20Geral.md) |

Total: 25 scripts, incluindo um arquivo vazio mantido como marcador de funcionalidade.
