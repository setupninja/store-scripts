# Scripts Globais

[Voltar ao índice](../README.md) · [Ver fluxos integrados](../Fluxos%20Integrados/Visão%20Geral.md)

## Histórico de notificações

Arquivo: `all/historico-notificacoes.js`

Adiciona um sino ao cabeçalho e abre uma gaveta lateral com as perguntas feitas pelo visitante. Lê o armazenamento `answer_status` do IndexedDB `SetupNinjaDB` e separa itens pendentes de itens respondidos. A gaveta pode ser fechada pelo botão, pelo fundo escurecido ou pela tecla `Escape`.

Detalhes importantes:

- evita inicialização duplicada com `window.__setupNinjaNotificationHistoryInitialized`;
- usa pontos de inserção diferentes em telas até 1199 px;
- depende da estrutura do cabeçalho e dos dados gravados pelo módulo de perguntas e respostas;
- não busca respostas na API: apenas apresenta o estado local.

## Notificação de pergunta respondida

Arquivo: `all/notificacao-respondida.js`

Procura perguntas ainda não visualizadas no armazenamento `answer_status`. Cada pergunta só volta a ser consultada depois de 10 minutos. O script consulta `https://customers-stn.vercel.app/questions/answers/_id/{id}`, faz até três verificações em paralelo e respeita `Retry-After` quando recebe HTTP 429.

Ao encontrar uma resposta, mostra um aviso e permite abrir um modal com pergunta, resposta, produto e link de retorno à loja. Depois da visualização, marca o item como `viewed` e mantém a resposta em `questions_answered`.

## Modal de oferta

Arquivo: `all/modal-offer.js`

Registra o componente `<offer-modal>` e mostra uma oferta quando o visitante tenta sair pelo topo da janela.

- só fica disponível após 120 segundos;
- não abre em larguras de até 900 px;
- aparece uma vez por sessão, controlado por `modal_offer_shown` no `sessionStorage`;
- sorteia um item ativo de `MODAL_POPUP_PRODUCTS.products`;
- usa `ACTUAL_PROMOTION` e `FILE_IMG_PREFIX` para a identidade visual;
- acrescenta `utm_source=modal-oferta` ao destino.

## Selo Entrega FULL

Arquivo: `all/tag-full.js`

Insere o selo nos cards quando a URL contém `utm_source=full` ou quando `habilitado-full` vale `true` no `localStorage`. Não duplica o selo e não o adiciona quando a tag promocional nativa `[data-tag="16987"]` já está presente. O clique abre `/entrega-full-rj` sem acionar o card do produto.

## Relações

- O histórico e a notificação dependem dos dados criados por [Perguntas e Respostas](../Página%20de%20Produto/Visão%20Geral.md#perguntas-e-respostas).
- O modal e o selo compartilham regras promocionais com [Campanha no Produto](../Página%20de%20Produto/Visão%20Geral.md#campanha-no-produto).
