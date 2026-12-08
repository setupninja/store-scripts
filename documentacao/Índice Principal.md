# Propósito

Este índice centraliza a documentação técnica dos **25 scripts front-end** ativos na loja virtual Setup Ninja (plataforma Dooca / Bagy), organizados por área de execução e fluxos integrados.

# Como é feito

A documentação separa cada script em um arquivo próprio dentro da pasta da sua área (`Scripts Globais/`, `Blog/`, `Coleções/`, `Página Inicial/` e `Página De Produto/`), além de mapear as integrações entre múltiplos scripts em `Fluxos Integrados/`.

## Scripts Globais (`all/`)

- [`all/historico-notificacoes.js`](Scripts%20Globais/Histórico%20De%20Notificações.md): Sino no cabeçalho com gaveta lateral de perguntas e respostas.
- [`all/modal-offer.js`](Scripts%20Globais/Modal%20De%20Oferta.md): Web Component `<offer-modal>` de oferta por intenção de saída em desktop.
- [`all/notificacao-respondida.js`](Scripts%20Globais/Notificação%20De%20Pergunta%20Respondida.md): Verificação em segundo plano e modal de resposta de perguntas.
- [`all/tag-full.js`](Scripts%20Globais/Etiqueta%20Entrega%20Full.md): Etiqueta verde "Entrega FULL" em cards elegíveis.

## Blog (`blog/`)

- [`blog/botoes-monte-seu-pc.js`](Blog/Botões%20Monte%20Seu%20PC.md): Chamadas para `/monte-seu-pc` com UTM no feed lateral e antes das tags.

## Coleções (`collection/`)

- [`collection/banner-dinamico-bora-jogar-o-que.js`](Coleções/Banner%20Dinâmico%20Bora%20Jogar%20O%20Quê.md): Banner diagonal dinâmico em `/computadores` via `game_label`.
- [`collection/botao-limpar-filtros.js`](Coleções/Botão%20Limpar%20Filtros.md): Feature flag desativada (`0 bytes`) mantida para reativação futura.
- [`collection/remover-banner-computadores-em-game_label.js`](Coleções/Remover%20Banner%20Em%20Filtro%20De%20Jogos.md): Oculta banners padrão quando `game_label=` está ativo.
- [`collection/remover-monte-seu-pc-card.js`](Coleções/Remover%20Card%20Monte%20Seu%20PC.md): Remove o card "Monte seu PC" das listagens comuns.

## Página Inicial (`home/`)

- [`home/2-produtos-por-vitrine-segmentada.js`](Página%20Inicial/Dois%20Produtos%20Por%20Vitrine%20Segmentada.md): Configura colunas por breakpoint no Owl Carousel das vitrines.
- [`home/bora-jogar-o-que.js`](Página%20Inicial/Quiz%20Bora%20Jogar%20O%20Quê.md): Quiz de 3 passos por jogos, orçamento no PIX e formato do setup.
- [`home/filtro-pcs.js`](Página%20Inicial/Filtro%20Técnico%20De%20Computadores.md): Filtro cruzado de GPU, CPU, RAM e SSD com `PCS_BAGY_DATA`.
- [`home/vitrines-segmentadas.js`](Página%20Inicial/Vitrines%20Segmentadas.md): Abas Starter, Advanced e Legend, fundos e carrossel 3D mobile.

## Página De Produto (`product/`)

- [`product/cupom-btn-product.js`](Página%20De%20Produto/Cupom%20Na%20Página%20De%20Produto.md): Pílula de cupom abaixo do PIX com aplicação automática no carrinho.
- [`product/des-dinamica-pcs-v2.js`](Página%20De%20Produto/Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md): Descrição técnica atual com peças, selos, FPS e YouTube.
- [`product/desc-dinamica-pc-square.js`](Página%20De%20Produto/Descrição%20Dinâmica%20Linha%20Square.md): Imagens e cores temáticas para `pc-gamer-square`.
- [`product/descricao-dinamica-dos-pcs.js`](Página%20De%20Produto/Descrição%20Dinâmica%20Dos%20Computadores%20Legada.md): Versão V1 minificada legada da descrição dos PCs.
- [`product/estilo-tag-promo.js`](Página%20De%20Produto/Estilo%20Da%20Etiqueta%20Promocional.md): Estilização da tag `[data-tag="16987"]` via `ACTUAL_PROMOTION`.
- [`product/ia-widget.js`](Página%20De%20Produto/Assistente%20De%20Inteligência%20Artificial.md): Chat com IA (Satoshi) em Shadow DOM integrado ao carrinho.
- [`product/mini-banner-info.js`](Página%20De%20Produto/Mini%20Banner%20Informativo.md): Mini banner da campanha com *skeleton loading*.
- [`product/product-action-bar-quando-scroll.js`](Página%20De%20Produto/Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md): Barra fixa de compra ao rolar e ajuste de botões flutuantes.
- [`product/qa-section-minify.js`](Página%20De%20Produto/Perguntas%20E%20Respostas%20Minificado.md): Versão de produção minificada de Perguntas e Respostas.
- [`product/qa-section-normal.js`](Página%20De%20Produto/Perguntas%20E%20Respostas%20Código%20Fonte.md): Código-fonte legível de Perguntas e Respostas.
- [`product/title-compre-tambem.js`](Página%20De%20Produto/Título%20Do%20Compre%20Junto.md): Tooltip com nome completo no widget "Compre Junto".
- [`product/view-3d-gabinete.js`](Página%20De%20Produto/Visualização%203D%20Do%20Gabinete.md): Visualizador 3D interativo do gabinete em Three.js.

# Regras, detalhes e nuances

- Apenas os scripts em `all/`, `blog/`, `collection/`, `home/` e `product/` são rastreados e vão para o repositório remoto conforme o `.gitignore`; pastas como `off/` e `backup/` são ignoradas.

## Documentações Relacionadas

- [Fluxos Integrados Entre Scripts](Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md)
