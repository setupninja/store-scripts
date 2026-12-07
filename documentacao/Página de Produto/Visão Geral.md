# Página de Produto

[Voltar ao índice](../README.md) · [Ver fluxos integrados](../Fluxos%20Integrados/Visão%20Geral.md)

## Descrição dinâmica dos PCs

### Versão atual

Arquivo: `product/des-dinamica-pcs-v2.js`

Substitui a descrição padrão de PCs Gamer por uma apresentação técnica com benefícios, componentes, tecnologias detectadas, estimativas de FPS, vídeo e contato pelo WhatsApp. Identifica o modelo pelo SKU e pelo título. Não atende a linha Square nem páginas cujo título não indica PC Gamer. A área de descrição é procurada em tentativas espaçadas; se não aparecer, o script desiste sem alterar a página.

### Versão anterior

Arquivo: `product/descricao-dinamica-dos-pcs.js`

Versão minificada anterior do mesmo conceito. Identifica o produto principalmente pelo título e mantém sua própria base de modelos, imagens, FPS e vídeos. Não deve ser assumida como cópia exata da V2; mudanças precisam ser conferidas nas duas versões quando ambas estiverem publicadas.

### Linha Square

Arquivo: `product/desc-dinamica-pc-square.js`

Atua somente em URLs com `pc-gamer-square` e no container `.stpnj-desc-main-div`. Lê a cor no trecho após `geometric-`, usa branco como fallback e troca imagens e cores de destaque para verde, preto, branco ou amarelo.

## Visualização 3D do gabinete

Arquivo: `product/view-3d-gabinete.js`

Renderiza o modelo do gabinete com Three.js 0.185.1, `GLTFLoader`, `DRACOLoader` e `MeshoptDecoder`. Obtém modelo e texturas por `data-product-id` em `https://ninjacollection.setupninjainfo.com.br/modeldata/{id}` e usa um GLB de fallback se a consulta falhar. Texturas externas usam `https://npc.setupninja.com.br/`.

O visitante pode girar o modelo, usar gesto de pinça e aplicar zoom com `Ctrl` + roda do mouse. O layout, a escala e o limite de densidade de pixels mudam por largura de tela. A renderização é pausada quando a aba ou a seção não estão visíveis. A cor do metal pode vir de `script[data-hexadecimal]`.

## Assistente de IA Satoshi

Arquivo: `product/ia-widget.js`

Widget minificado de conversa sobre o produto. Descobre SKU, nome, produto e variação por configuração global, atributos `data-*`, dados da Dooca e elementos da página. A API padrão é `https://ia.setupninja.com.br/`.

Além da conversa, o widget:

- mostra produtos recomendados e acrescenta UTMs aos links;
- adiciona itens ao carrinho e trata falta de estoque e limite por pedido;
- mantém até 15 produtos recentes no IndexedDB `NinjaChatDB`, com fallback em `ninja_chat_history_products` no `localStorage`;
- guarda um espelho do carrinho e cache de imagens no `localStorage`;
- expõe `window.NinjaChat` e o alias legado `window.GretaChat` para abrir, fechar, trocar SKU e registrar ações.

As respostas são formatadas como Markdown limitado e exibem o aviso de que a IA pode errar. Como o arquivo está minificado, alterações devem ser feitas na fonte original do widget, quando disponível, e depois recompiladas.

## Cupom no produto

Arquivo: `product/cupom-btn-product.js`

Consulta o cupom da variação em `https://monte-seu-pc.setupninja.com.br/quick_data/coupons/product`. Só exibe a pílula quando há cupom aplicável, o preço atende à compra mínima e o cupom não é de frete. Calcula descontos percentuais ou fixos e considera mais 15% de PIX apenas quando a API informa `hasPixDiscount`.

Ao clicar, copia o código, grava `_dc_coupon_code`, adiciona a variação ao carrinho e valida o estado real pela API de checkout da Dooca. O estado por variação usa `ninja_coupon_applied_{variationId}` no `sessionStorage`. Falhas de rede ou dados ausentes encerram o script sem mostrar uma oferta incorreta.

## Campanha no produto

### Tag promocional

Arquivo: `product/estilo-tag-promo.js`

Estiliza `[data-tag="16987"]` com título e cores de `ACTUAL_PROMOTION`. Não roda na Home. A observação termina ao encontrar a tag ou após 20 segundos.

### Mini banner

Arquivo: `product/mini-banner-info.js`

Usa `ACTUAL_PROMOTION.productBanner` e `FILE_IMG_PREFIX`, exibe um esqueleto durante o carregamento e oculta o bloco se a imagem falhar. O link leva a `/promocao` com `utm_source=product_minibanner`.

## Barra fixa de compra

Arquivo: `product/product-action-bar-quando-scroll.js`

Replica preço, PIX, parcelamento e ação de compra em uma barra fixa. Um `IntersectionObserver` mostra a barra quando o formulário principal sai da tela. O botão envia o formulário oficial e mostra carregamento temporário. O script também desloca `.fab-button` para evitar sobreposição e reserva espaço no rodapé.

## Perguntas e respostas

### Fonte legível

Arquivo: `product/qa-section-normal.js`

Permite listar, enviar e curtir perguntas. Usa `https://customers-stn.vercel.app/`, valida nome e telefone brasileiro, cria um UUID anônimo e usa o IndexedDB `SetupNinjaDB`:

- `qa_section`: cache das perguntas por 20 minutos;
- `comment_likes`: bloqueio local de curtida repetida;
- `answer_status`: perguntas enviadas e seu estado.

O modal “Ver todas” carrega páginas adicionais ao rolar. Perguntas novas aparecem como pendentes até receberem resposta.

### Versão minificada

Arquivo: `product/qa-section-minify.js`

Versão compactada para publicação. Deve manter o mesmo contrato da versão legível, mas a equivalência precisa ser verificada após cada alteração; o nome do arquivo não garante que as duas versões estejam sincronizadas.

Os dados de `answer_status` alimentam os [Scripts Globais](../Scripts%20Globais/Visão%20Geral.md).

## Título completo no Compre Junto

Arquivo: `product/title-compre-tambem.js`

Espera o widget `.bagy-buy-together .products-order-bump`, aguarda mais 2 segundos e copia o texto dos títulos para o atributo `title`. Isso permite ler nomes truncados pela dica nativa do navegador. O observador encerra ao concluir ou após 60 segundos.
