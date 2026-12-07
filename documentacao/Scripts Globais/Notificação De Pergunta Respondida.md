# `all/notificacao-respondida.js` — Notificação de Pergunta Respondida

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Verifica em segundo plano se as perguntas feitas pelo cliente nos produtos já foram respondidas pela equipe e exibe um aviso interativo em qualquer página da loja.

---

## 🎯 O que ele faz
1. **Filtra perguntas pendentes:** Lê a store `answer_status` no IndexedDB (`SetupNinjaDB`), ignorando itens já visualizados (`viewed === true`) ou checados há menos de **10 minutos** (`CHECK_INTERVAL_MS`).
2. **Consulta a API em fila:** Busca respostas em `https://customers-stn.vercel.app/questions/answers/_id/{id}` com até **3 verificações simultâneas** (`MAX_CONCURRENT_CHECKS = 3`), mantendo a ordem original da fila.
3. **Atualiza o banco local:** Quando há resposta, marca `status = "answered"` em `answer_status` e salva o objeto completo na store `questions_answered`.
4. **Exibe popup de aviso:** Mostra um card flutuante (`.answer-notification-popup`) com a foto do produto e uma prévia de até 80 caracteres da resposta.
5. **Abre modal completo:** Ao clicar em **"Ver resposta"**, abre o modal em formato de chat (`.answer-bg-modal`) com pergunta, curtidas, nome do atendente, resposta, selo *"15% OFF NO PIX"* e botão para o produto (`?utm_source=setupninja&utm_medium=answermodal`), marcando o item como `viewed = true`.

---

## ⚙️ Regras e Nuances Importantes
- **Tratamento de Rate Limit (HTTP 429):** Aguarda o tempo do header `Retry-After` (ou 60s por padrão) e tenta novamente até 3 vezes antes de atualizar `last_checked_at` e seguir para o próximo item.
- **Fila sequencial de exibição:** Ao fechar o popup ou o modal, o script busca automaticamente a próxima pergunta respondida não visualizada na lista.
- **Segurança contra XSS:** Usa `escapeHtml()` antes de inserir nomes de produtos, apelidos, perguntas e respostas no HTML.
- **Dependências globais:** Utiliza `openDb`, `idbGet` e `idbSet` definidos para o banco `SetupNinjaDB`.

---

## 🔗 Documentações Relacionadas
- [Histórico de Notificações](Histórico%20De%20Notificações.md) — Exibe na gaveta do cabeçalho as perguntas e respostas salvas no mesmo `SetupNinjaDB`.
- [Perguntas e Respostas (Código Fonte)](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Código%20Fonte.md) — Origem das perguntas salvas em `answer_status`.
- [Perguntas e Respostas (Minificado)](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Minificado.md) — Versão de produção do módulo de perguntas.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Visão geral do fluxo de Perguntas e Respostas.
