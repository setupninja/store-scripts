# Fluxos Integrados

[Voltar ao índice](../README.md)

## Recomendação por jogos

1. O [quiz da Página Inicial](../Página%20Inicial/Visão%20Geral.md#quiz-bora-jogar-o-quê) coleta jogos, preço e formato.
2. O resultado abre `/computadores` com `game_label` e outros filtros.
3. [Coleções](../Coleções/Visão%20Geral.md#banner-por-jogos) cria o banner específico e oculta os banners genéricos.
4. Quando a grade fica disponível, a página rola até os produtos.

O contrato principal entre as áreas é o parâmetro `game_label`. Qualquer mudança nos slugs dos jogos precisa ser aplicada no gerador da URL e no mapa de imagens da coleção.

## Perguntas e notificações

1. [Perguntas e Respostas](../Página%20de%20Produto/Visão%20Geral.md#perguntas-e-respostas) envia a pergunta e grava `answer_status` no IndexedDB `SetupNinjaDB`.
2. [Notificação de Pergunta Respondida](../Scripts%20Globais/Visão%20Geral.md#notificação-de-pergunta-respondida) consulta a API, atualiza o estado e avisa o visitante.
3. [Histórico de Notificações](../Scripts%20Globais/Visão%20Geral.md#histórico-de-notificações) apresenta perguntas pendentes e respondidas no cabeçalho.

Os três scripts precisam manter compatíveis o nome do banco, o nome da store e o formato de cada registro.

## Promoções

`ACTUAL_PROMOTION` e `FILE_IMG_PREFIX` conectam:

- o [Modal de Oferta](../Scripts%20Globais/Visão%20Geral.md#modal-de-oferta);
- a [Tag Promocional](../Página%20de%20Produto/Visão%20Geral.md#tag-promocional);
- o [Mini Banner](../Página%20de%20Produto/Visão%20Geral.md#mini-banner).

O [Cupom no Produto](../Página%20de%20Produto/Visão%20Geral.md#cupom-no-produto) é um fluxo separado: seus dados vêm da API de cupons e são confirmados na API de checkout.

## Vitrines segmentadas

[Vitrines Segmentadas](../Página%20Inicial/Visão%20Geral.md#vitrines-segmentadas) controla conteúdo, nível e aparência. [Quantidade de Produtos](../Página%20Inicial/Visão%20Geral.md#quantidade-de-produtos-nas-vitrines) reinicia o Owl Carousel e define quantos cards aparecem em cada largura. Os dois scripts dependem dos mesmos seletores e devem ser revisados juntos quando a estrutura da Home mudar.

## Experiência na página de produto

A [Descrição Dinâmica](../Página%20de%20Produto/Visão%20Geral.md#descrição-dinâmica-dos-pcs), a [Visualização 3D](../Página%20de%20Produto/Visão%20Geral.md#visualização-3d-do-gabinete) e o [Assistente de IA](../Página%20de%20Produto/Visão%20Geral.md#assistente-de-ia-satoshi) explicam o produto. A [Barra Fixa](../Página%20de%20Produto/Visão%20Geral.md#barra-fixa-de-compra) e o [Cupom](../Página%20de%20Produto/Visão%20Geral.md#cupom-no-produto) mantêm a ação de compra acessível. Todos dependem do produto e da variação corretos, mas não compartilham uma única fonte de identificação; por isso, mudanças no HTML do formulário devem ser testadas em todos eles.
