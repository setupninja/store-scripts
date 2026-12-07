# Coleções

[Voltar ao índice](../README.md) · [Ver fluxo de recomendação](../Fluxos%20Integrados/Visão%20Geral.md#recomendação-por-jogos)

## Banner por jogos

Arquivo: `collection/banner-dinamico-bora-jogar-o-que.js`

Na rota `/computadores`, lê `game_label` da URL e monta um banner com título e imagens dos jogos selecionados. São reconhecidos `cs`, `fortnite`, `valorant`, `gta`, `bf6`, `cod`, `lol` e `freefire`. Depois que `.collection-content` aparece, o script rola suavemente até a listagem. A espera termina ao encontrar o conteúdo ou após 10 segundos.

## Ocultação dos banners genéricos

Arquivo: `collection/remover-banner-computadores-em-game_label.js`

Quando a rota é `/computadores` e existe `game_label`, injeta CSS para esconder `.collection-banner` e `.custom-carousel-general-container`, além de ajustar o espaçamento superior da coleção. Ele complementa o banner por jogos; não gera conteúdo por conta própria.

## Remoção do card Monte seu PC

Arquivo: `collection/remover-monte-seu-pc-card.js`

Observa a grade e remove a coluna do produto cujo título contém `MONTE SEU PC:`. O observador termina depois da remoção ou após 20 segundos. Isso evita que o produto usado pelo processo de montagem apareça entre computadores prontos.

## Botão Limpar Filtros

Arquivo: `collection/botao-limpar-filtros.js`

O arquivo está vazio. Portanto, não cria botão, não registra eventos e não tem impacto em execução. Deve ser tratado apenas como marcador de uma funcionalidade desativada até que receba código novamente.

## Relações

- O parâmetro `game_label` é produzido pelo [quiz da Página Inicial](../Página%20Inicial/Visão%20Geral.md#quiz-bora-jogar-o-quê).
- As três partes do fluxo estão resumidas em [Recomendação por Jogos](../Fluxos%20Integrados/Visão%20Geral.md#recomendação-por-jogos).
