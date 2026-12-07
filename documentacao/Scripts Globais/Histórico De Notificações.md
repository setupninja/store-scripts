# `all/historico-notificacoes.js` — Histórico de Notificações de Perguntas

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Adiciona um ícone de sino no cabeçalho da loja que abre uma gaveta lateral (*drawer*) com o histórico de perguntas feitas pelo cliente nos produtos e o status de cada resposta.

---

## 🎯 O que ele faz
1. **Injeta o sino no cabeçalho:** Insere o botão `#notification-history` no cabeçalho desktop (`.header-middle` e `.header-fixed`) ou mobile (`.header-mobile`, quando `window.innerWidth <= 1199`).
2. **Lê o IndexedDB local:** Busca todas as perguntas registradas na object store `answer_status` do banco `SetupNinjaDB` (usando a função global `openDb`).
3. **Monta a gaveta lateral:** Cria o painel `#notification-history-drawer` e o fundo escuro `.nh-overlay`, exibindo cada pergunta com foto e link do produto:
   - **Respondida (`status === "answered"`):** mostra a prévia da resposta.
   - **Pendente:** exibe a etiqueta *"Aguardando resposta"*.
   - **Vazia:** exibe *"Sem perguntas."* caso não haja registros válidos (com imagem e mensagem).
4. **Atualização dinâmica:** Expõe `window.updateNotificationList()` para re-renderizar a lista quando uma nova pergunta ou resposta for gravada sem recarregar a página.

---

## ⚙️ Regras e Nuances Importantes
- **Instância única:** Usa `window.__setupNinjaNotificationHistoryInitialized` para impedir que o sino e a gaveta sejam criados duas vezes.
- **Elementos flutuantes:** Ao abrir a gaveta, chama `window.hide_floating_elements()` (se existir); ao fechar, chama `window.show_floating_elements()`.
- **Acessibilidade e fechamento:** Fecha ao clicar no botão fechar (`#notification-history-close`), clicar fora (`.nh-overlay`) ou pressionar `Escape`, devolvendo o foco para o sino principal.

---

## 🔗 Documentações Relacionadas
- [Notificação de Pergunta Respondida](Notificação%20De%20Pergunta%20Respondida.md) — Verifica respostas na API, exibe o aviso na tela e atualiza o status lido por este histórico.
- [Perguntas e Respostas (Código Fonte)](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Código%20Fonte.md) — Grava as perguntas enviadas na store `answer_status` do `SetupNinjaDB`.
- [Perguntas e Respostas (Minificado)](../Página%20De%20Produto/Perguntas%20E%20Respostas%20Minificado.md) — Versão de produção que alimenta o histórico.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Visão geral do fluxo completo de Perguntas e Respostas.
