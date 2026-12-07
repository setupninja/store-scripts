# `product/qa-section-normal.js` — Perguntas e Respostas (Código Fonte)

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Código-fonte completo e legível do módulo de **Perguntas e Respostas**, usado para desenvolvimento e manutenção antes da geração da versão minificada de produção.

---

## 🎯 Arquitetura e Funções Principais
- **Constantes:** `API_URL` (`https://customers-stn.vercel.app/`), `PAGE_SIZE = 10` e limites de prévia responsivos (`MAX_PREVIEW`: 80px mobile, 130px tablet, 200px desktop).
- **Sanitização e validação:** `sanitize()` normaliza texto em Unicode `NFKC` removendo caracteres especiais; `sanitizePhone()` e `isValidBRPhone()` validam números brasileiros contra um `Set` de DDDs oficiais.
- **Identificação anônima:** `createClientUUID()` gera UUID v4 com `crypto.getRandomValues()` e grava em `localStorage`.
- **IndexedDB (`SetupNinjaDB`):**
  - `comment_likes`: registra curtidas locais para impedir repetição.
  - `qa_section`: cacheia perguntas por 20 minutos (`1.200.000ms`).
  - `answer_status`: armazena perguntas enviadas com status pendente para acompanhamento global.
- **Modais:** `openContactModal()` (Nome e Telefone com máscara) e `openAllQuestionsModal()` (paginação infinita).

---

## 🔗 Documentações Relacionadas
- [Perguntas e Respostas (Minificado)](Perguntas%20E%20Respostas%20Minificado.md) — Versão compilada usada em produção.
- [Notificação de Pergunta Respondida](../Scripts%20Globais/Notificação%20De%20Pergunta%20Respondida.md) — Lê `answer_status` para avisar quando uma pergunta é respondida.
- [Histórico de Notificações](../Scripts%20Globais/Histórico%20De%20Notificações.md) — Exibe o histórico salvo em `answer_status` no sino do cabeçalho.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Fluxo completo de Perguntas e Respostas.
