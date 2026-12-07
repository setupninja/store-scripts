# Página Inicial

[Voltar ao índice](../README.md) · [Ver fluxos integrados](../Fluxos%20Integrados/Visão%20Geral.md)

## Quiz Bora Jogar o Quê

Arquivo: `home/bora-jogar-o-que.js`

Conduz o visitante por três escolhas: jogos, faixa de preço e formato do computador. A interface aceita toque, arraste e setas. O resultado abre a coleção com filtros na URL, incluindo `game_label`, para que os scripts de coleção montem a página de destino.

Regras importantes:

- exige pelo menos um jogo;
- calcula a faixa permitida a partir das opções disponíveis;
- diferencia computador avulso de kit completo;
- depende dos elementos específicos do bloco configurado na Home.

Veja o restante do caminho em [Recomendação por Jogos](../Fluxos%20Integrados/Visão%20Geral.md#recomendação-por-jogos).

## Filtro técnico de PCs

Arquivo: `home/filtro-pcs.js`

Oferece seletores de placa de vídeo, processador, memória e SSD. As opções disponíveis são recalculadas conforme as escolhas para evitar combinações sem produto. Ao confirmar, o visitante é enviado à coleção com os filtros correspondentes. O componente também permite limpar a seleção.

## Vitrines segmentadas

Arquivo: `home/vitrines-segmentadas.js`

Controla as linhas Gamer e Completo, cada uma com os níveis Starter, Advanced e Legend. Troca vitrines, fundos e textos de benefícios; pré-carrega imagens e, em telas de até 600 px, transforma os níveis em um carrossel por toque. Gamer inicia em Advanced e Completo em Starter. O observador de montagem encerra ao configurar as duas áreas ou após 20 segundos.

## Quantidade de produtos nas vitrines

Arquivo: `home/2-produtos-por-vitrine-segmentada.js`

Reinicia os carrosséis Owl das seis vitrines e aplica estas quantidades:

| Largura | Produtos visíveis |
|---|---:|
| até 359 px | 1 |
| 360 a 639 px | 2 |
| 640 a 1219 px | 3 |
| 1220 a 1365 px | 4 |
| 1366 px ou mais | 5 |

Depende de jQuery e Owl Carousel já carregados. Ele ajusta a apresentação; a troca entre vitrines continua sendo responsabilidade de `vitrines-segmentadas.js`.
