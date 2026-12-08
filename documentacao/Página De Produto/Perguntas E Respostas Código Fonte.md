# Propósito

O script `product/qa-section-normal.js` é o código-fonte completo e legível do módulo de **Perguntas e Respostas** da página de produto, usado para desenvolvimento e manutenção antes da geração da versão minificada.

# Como é feito

1. Define `API_URL` (`https://customers-stn.vercel.app/`), `PAGE_SIZE = 10` e limites responsivos de corte de prévia (`MAX_PREVIEW`: 80px mobile, 130px tablet, 200px desktop).
2. Implementa `sanitize()` (normalização Unicode `NFKC` e remoção de caracteres especiais), `sanitizePhone()` e `isValidBRPhone()` (validação contra `Set` de DDDs oficiais).
3. Gerencia três object stores no IndexedDB `SetupNinjaDB`: `comment_likes` (trava de curtidas), `qa_section` (cache de 20 minutos) e `answer_status` (perguntas pendentes para acompanhamento global).
4. Renderiza `openContactModal()` (Nome e Telefone com máscara) e `openAllQuestionsModal()` (listagem paginada por rolagem infinita).

# Regras, detalhes e nuances

- **UUID do cliente:** `createClientUUID()` gera UUID v4 com `crypto.getRandomValues()` e persiste no `localStorage`.
- **Sincronização com produção:** Qualquer alteração aqui precisa ser compilada para `product/qa-section-minify.js` para entrar em vigor na loja.

## Documentações Relacionadas

- [Perguntas E Respostas Minificado](Perguntas%20E%20Respostas%20Minificado.md)
- [Notificação De Pergunta Respondida](../Scripts%20Globais/Notificação%20De%20Pergunta%20Respondida.md)
- [Histórico De Notificações](../Scripts%20Globais/Histórico%20De%20Notificações.md)
