# `product/qa-section-minify.js` — Perguntas e Respostas (Minificado)

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Versão minificada em produção do sistema de **Perguntas e Respostas** nos produtos. Permite enviar dúvidas, receber aviso pelo WhatsApp e curtir respostas.

---

## 🎯 O que ele faz
1. **Listagem com cache:** Busca perguntas respondidas na API e guarda cache no IndexedDB (`SetupNinjaDB`) por 20 minutos.
2. **Envio de pergunta:** Campo com validação de 8 a 300 caracteres, modal de Nome e Telefone para notificação no WhatsApp e envio para `https://customers-stn.vercel.app/questions/ask`.
3. **Estado pendente em tempo real:** Exibe a pergunta recém-enviada no topo com efeito *shimmer* e status *"Aguardando resposta"*, salvando na store `answer_status`.
4. **Curtidas com trava local:** Registra likes no IndexedDB (`comment_likes`) com debounce para evitar curtidas repetidas.
5. **Modal com paginação infinita:** Botão "Ver todas as perguntas" carrega novas páginas conforme a rolagem.

---

## ⚙️ Regras e Nuances Importantes
- **Validação de telefone:** Exige 10 ou 11 dígitos, DDD brasileiro válido (`11` a `99`), nono dígito em celulares e rejeita sequências repetidas.
- **UUID do visitante:** Gera e persiste `client_uuid` no `localStorage` para visitantes não logados.

---

## 🔗 Documentações Relacionadas
- [Perguntas e Respostas (Código Fonte)](Perguntas%20E%20Respostas%20Código%20Fonte.md) — Versão legível utilizada para manutenção antes da minificação.
- [Notificação de Pergunta Respondida](../Scripts%20Globais/Notificação%20De%20Pergunta%20Respondida.md) — Verifica respostas das perguntas gravadas por este módulo.
- [Histórico de Notificações](../Scripts%20Globais/Histórico%20De%20Notificações.md) — Lista no cabeçalho as perguntas salvas em `answer_status`.
- [Descrição Dinâmica dos Computadores (Versão 2)](Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md) — Bloco técnico exibido acima da seção de perguntas.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Fluxo completo de Perguntas e Respostas.
