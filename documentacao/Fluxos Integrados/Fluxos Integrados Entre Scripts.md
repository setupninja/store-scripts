# Fluxos Integrados Entre Scripts

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Mapeamento dos fluxos em que múltiplos scripts da loja Setup Ninja compartilham parâmetros de URL, variáveis globais, eventos ou armazenamento local (`IndexedDB` / `localStorage`).

---

## 1. Fluxo de Recomendação por Jogos
1. [Quiz Bora Jogar O Quê?](../Página%20Inicial/Quiz%20Bora%20Jogar%20O%20Quê.md) (`home/bora-jogar-o-que.js`) coleta jogos, orçamento e formato, gerando uma URL com `feature-56055`, `feature-56095`, `price_max` e `game_label=...`.
2. [Remover Banner em Filtro de Jogos](../Coleções/Remover%20Banner%20Em%20Filtro%20De%20Jogos.md) (`collection/remover-banner-computadores-em-game_label.js`) oculta os banners padrão de `/computadores` quando `game_label=` está presente.
3. [Banner Dinâmico Bora Jogar O Quê?](../Coleções/Banner%20Dinâmico%20Bora%20Jogar%20O%20Quê.md) (`collection/banner-dinamico-bora-jogar-o-que.js`) cria a colagem diagonal dos jogos selecionados e rola até os produtos.

---

## 2. Fluxo das Vitrines Segmentadas na Home
1. [Vitrines Segmentadas](../Página%20Inicial/Vitrines%20Segmentadas.md) (`home/vitrines-segmentadas.js`) controla as abas *Starter*, *Advanced* e *Legend*, troca os fundos de banner e monta o carrossel 3D mobile.
2. [Dois Produtos por Vitrine Segmentada](../Página%20Inicial/Dois%20Produtos%20Por%20Vitrine%20Segmentada.md) (`home/2-produtos-por-vitrine-segmentada.js`) reconfigura o Owl Carousel com a quantidade de colunas por breakpoint.

---

## 3. Fluxo de Campanhas Promocionais (`ACTUAL_PROMOTION`)
A variável global `ACTUAL_PROMOTION` (junto com `FILE_IMG_PREFIX`) alimenta simultaneamente:
- [Modal de Oferta](../Scripts%20Globais/Modal%20De%20Oferta.md) (`all/modal-offer.js`): fundo, cor e logo do pop-up de saída.
- [Estilo da Etiqueta Promocional](../Página%20De%20Produto/Estilo%20Da%20Etiqueta%20Promocional.md) (`product/estilo-tag-promo.js`): cor, texto e tooltip da tag nativa `[data-tag="16987"]`.
- [Mini Banner Informativo](../Página%20De%20Produto/Mini%20Banner%20Informativo.md) (`product/mini-banner-info.js`): imagem do mini banner na página do produto.

Além disso, [Etiqueta Entrega FULL](../Scripts%20Globais/Etiqueta%20Entrega%20Full.md) (`all/tag-full.js`) verifica a presença de `[data-tag="16987"]` para não sobrepor a etiqueta oficial de campanha.

---

## 4. Fluxo de Perguntas, Respostas e Notificações (`SetupNinjaDB`)
1. [Perguntas e Respostas (Código Fonte)](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Código%20Fonte.md) e [Perguntas e Respostas (Minificado)](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Minificado.md) enviam a dúvida para a API e registram o item pendente na store `answer_status` do IndexedDB `SetupNinjaDB`.
2. [Notificação de Pergunta Respondida](../Scripts%20Globais/Notificação%20De%20Pergunta%20Respondida.md) (`all/notificacao-respondida.js`) consulta a API em segundo plano, atualiza `answer_status` e `questions_answered`, e exibe o popup/modal quando há resposta.
3. [Histórico de Notificações](../Scripts%20Globais/Histórico%20De%20Notificações.md) (`all/historico-notificacoes.js`) lê `answer_status` e lista todas as perguntas e respostas na gaveta do sino no cabeçalho.

---

## 5. Fluxo de Conversão na Página de Produto
- [Barra Fixa de Compra ao Rolar](../Página%20De%20Produto/Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md) (`product/product-action-bar-quando-scroll.js`) monitora o bloco principal de compra e, ao subir no rodapé, reposiciona `.setup-ninja-fab` e o botão do [Assistente de Inteligência Artificial](../Página%20De%20Produto/Assistente%20De%20Inteligência%20Artificial.md) (`product/ia-widget.js`).
- [Assistente de Inteligência Artificial](../Página%20De%20Produto/Assistente%20De%20Inteligência%20Artificial.md) e [Cupom na Página de Produto](../Página%20De%20Produto/Cupom%20Na%20Página%20De%20Produto.md) (`product/cupom-btn-product.js`) interagem com o mesmo token de carrinho `_dc_cart` e com a API de checkout da Dooca (`shopid: 174137`).

---

## 6. Fluxo de Descrição Dinâmica dos Computadores
- [Descrição Dinâmica dos Computadores (Versão 2)](../Página%20De%20Produto/Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md) (`product/des-dinamica-pcs-v2.js`) é a versão atual que substitui a [Descrição Dinâmica dos Computadores (Legada)](../Página%20De%20Produto/Descrição%20Dinâmica%20Dos%20Computadores%20Legada.md) (`product/descricao-dinamica-dos-pcs.js`).
- [Descrição Dinâmica Linha Square](../Página%20De%20Produto/Descrição%20Dinâmica%20Linha%20Square.md) (`product/desc-dinamica-pc-square.js`) atende exclusivamente os modelos `pc-gamer-square` (exceto modelos `by asus` tratados na V2).
