# Propósito

Este documento mapeia os fluxos em que múltiplos scripts da loja Setup Ninja dependem uns dos outros por meio de parâmetros de URL, variáveis globais, armazenamento local (`IndexedDB` / `localStorage`) ou reposicionamento de interface.

# Como é feito

Os scripts se integram em seis fluxos principais:

1. **Recomendação por jogos:** [Quiz Bora Jogar O Quê?](../Página%20Inicial/Quiz%20Bora%20Jogar%20O%20Quê.md) gera a URL com `game_label` e filtros de hardware -> [Remover Banner Em Filtro De Jogos](../Coleções/Remover%20Banner%20Em%20Filtro%20De%20Jogos.md) oculta banners padrão -> [Banner Dinâmico Bora Jogar O Quê?](../Coleções/Banner%20Dinâmico%20Bora%20Jogar%20O%20Quê.md) monta a colagem e rola até os produtos.
2. **Vitrines segmentadas:** [Vitrines Segmentadas](../Página%20Inicial/Vitrines%20Segmentadas.md) gerencia abas e fundos -> [Dois Produtos Por Vitrine Segmentada](../Página%20Inicial/Dois%20Produtos%20Por%20Vitrine%20Segmentada.md) ajusta as colunas do Owl Carousel.
3. **Campanhas promocionais (`ACTUAL_PROMOTION`):** A variável global alimenta [Modal De Oferta](../Scripts%20Globais/Modal%20De%20Oferta.md), [Estilo Da Etiqueta Promocional](../Página%20De%20Produto/Estilo%20Da%20Etiqueta%20Promocional.md) e [Mini Banner Informativo](../Página%20De%20Produto/Mini%20Banner%20Informativo.md). Além disso, [Etiqueta Entrega Full](../Scripts%20Globais/Etiqueta%20Entrega%20Full.md) respeita a tag oficial `[data-tag="16987"]` para não sobrepor a campanha.
4. **Perguntas, respostas e notificações (`SetupNinjaDB`):** [Perguntas E Respostas Código Fonte](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Código%20Fonte.md) (compilado em [Perguntas E Respostas Minificado](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Minificado.md)) grava perguntas em `answer_status` -> [Notificação De Pergunta Respondida](../Scripts%20Globais/Notificação%20De%20Pergunta%20Respondida.md) consulta respostas e exibe o modal -> [Histórico De Notificações](../Scripts%20Globais/Histórico%20De%20Notificações.md) lista o histórico no cabeçalho.
5. **Conversão na página de produto:** [Barra Fixa De Compra Ao Rolar](../Página%20De%20Produto/Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md) reposiciona o botão do [Assistente De Inteligência Artificial](../Página%20De%20Produto/Assistente%20De%20Inteligência%20Artificial.md) ao subir no rodapé; o assistente e [Cupom Na Página De Produto](../Página%20De%20Produto/Cupom%20Na%20Página%20De%20Produto.md) compartilham o token `_dc_cart` e a API de checkout da Dooca.
6. **Descrições dinâmicas:** [Descrição Dinâmica Dos Computadores Versão 2](../Página%20De%20Produto/Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md) substitui [Descrição Dinâmica Dos Computadores Legada](../Página%20De%20Produto/Descrição%20Dinâmica%20Dos%20Computadores%20Legada.md), enquanto [Descrição Dinâmica Linha Square](../Página%20De%20Produto/Descrição%20Dinâmica%20Linha%20Square.md) atende exclusivamente `pc-gamer-square`.

# Regras, detalhes e nuances

- Alterações em `ACTUAL_PROMOTION`, `game_label`, estrutura de `SetupNinjaDB` (`answer_status`), seletores do widget de IA (`#ninja-chat-host`) ou no token `_dc_cart` exigem verificação em todos os scripts do respectivo fluxo para manter a compatibilidade.

## Documentações Relacionadas

- [Índice Principal](../Índice%20Principal.md)
