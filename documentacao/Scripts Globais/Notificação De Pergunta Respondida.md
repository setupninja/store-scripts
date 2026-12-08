# Propósito

O script `all/notificacao-respondida.js` verifica em segundo plano se perguntas enviadas anteriormente pelo cliente já foram respondidas pela equipe e exibe um aviso interativo em qualquer página da loja.

# Como é feito

1. Lê todos os registros da store `answer_status` no IndexedDB `SetupNinjaDB` (via `openDb`) e filtra os que ainda não têm `viewed === true` e já passaram do intervalo de checagem de **10 minutos** (`CHECK_INTERVAL_MS`).
2. Consulta `https://customers-stn.vercel.app/questions/answers/_id/{id}` com até **3 requisições simultâneas** (`MAX_CONCURRENT_CHECKS = 3`), mantendo a ordem original da fila.
3. Quando encontra resposta, atualiza `status = "answered"` e `answer` em `answer_status`, e grava o retorno completo na store `questions_answered`.
4. Exibe o popup `.answer-notification-popup` com prévia de até 80 caracteres; ao clicar em **"Ver resposta"**, abre o modal estilo chat `.answer-bg-modal` com pergunta, curtidas, atendente, resposta, selo *"15% OFF NO PIX"* e link do produto com `?utm_source=setupninja&utm_medium=answermodal`, marcando `viewed = true`.

# Regras, detalhes e nuances

- **Rate limit (HTTP 429):** Respeita o header `Retry-After` (ou aguarda 60 segundos por padrão) por até 3 tentativas antes de atualizar `last_checked_at` e seguir adiante.
- **Exibição em fila:** Ao fechar o popup ou o modal, o script busca automaticamente a próxima pergunta respondida ainda não visualizada.
- **Segurança contra XSS:** Sanitiza strings de produto, apelido, pergunta e resposta com `escapeHtml()` antes de inserir no DOM.

## Documentações Relacionadas

- [Histórico De Notificações](Histórico%20De%20Notificações.md)
- [Perguntas E Respostas Código Fonte](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Código%20Fonte.md)
- [Perguntas E Respostas Minificado](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Minificado.md)
