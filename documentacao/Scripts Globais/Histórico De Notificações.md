# Propósito

O script `all/historico-notificacoes.js` permite que o cliente consulte, em qualquer página da loja, todas as perguntas já enviadas nos produtos e veja se cada uma foi respondida ou ainda está aguardando atendimento.

# Como é feito

1. Injeta o botão de sino `#notification-history` no cabeçalho desktop (`.header-middle .justify-content-between.align-items-center` e `.header-fixed .justify-content-between.align-items-center`) ou mobile (`.header-mobile .row.equal.no-gutters` quando `window.innerWidth <= 1199`).
2. Lê os registros locais na object store `answer_status` do IndexedDB `SetupNinjaDB` por meio da função global `openDb`.
3. Renderiza a gaveta lateral `#notification-history-drawer` e o overlay `.nh-overlay` com foto, link para o produto, texto da pergunta e status (`answered` mostra a prévia da resposta; pendente mostra *"Aguardando resposta"*).
4. Expõe `window.updateNotificationList()` para atualizar a lista sem recarregar a página quando novas perguntas ou respostas são salvas.

# Regras, detalhes e nuances

- **Instância única:** Usa `window.__setupNinjaNotificationHistoryInitialized` para impedir duplicação do sino e da gaveta; caso não encontre `header.header` ou a linha de destino no cabeçalho, reseta a flag para `false` e encerra.
- **Filtro de exibição:** Só renderiza itens que possuam `product_image` e `message`; se não houver itens válidos, exibe *"Sem perguntas."*.
- **Elementos flutuantes:** Ao abrir a gaveta, chama `window.hide_floating_elements()`; ao fechar, chama `window.show_floating_elements()`.
- **Fechamento e foco:** Fecha pelo botão `#notification-history-close`, clique no overlay ou tecla `Escape`, devolvendo o foco para o sino principal.

## Documentações Relacionadas

- [Notificação De Pergunta Respondida](Notificação%20De%20Pergunta%20Respondida.md)
- [Perguntas E Respostas Código Fonte](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Código%20Fonte.md)
- [Perguntas E Respostas Minificado](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Minificado.md)
