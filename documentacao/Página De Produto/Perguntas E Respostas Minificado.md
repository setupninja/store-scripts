# Propósito

O script `product/qa-section-minify.js` é a versão de produção minificada do sistema de **Perguntas e Respostas** na página do produto, permitindo consultar dúvidas existentes, enviar novas perguntas com aviso via WhatsApp e curtir respostas.

# Como é feito

1. Carrega perguntas respondidas da API `https://customers-stn.vercel.app/` com cache de 20 minutos no IndexedDB (`SetupNinjaDB`, store `qa_section`).
2. Permite enviar perguntas (8 a 300 caracteres) após coletar Nome e Telefone no modal de contato, enviando para `/questions/ask` e salvando localmente em `answer_status`.
3. Exibe a pergunta recém-enviada no topo da lista com efeito *shimmer* e status *"Aguardando resposta"*.
4. Controla curtidas na store `comment_likes` do `SetupNinjaDB` com debounce e oferece modal paginado por rolagem infinita para ver todas as perguntas.

# Regras, detalhes e nuances

- **Validação de telefone:** Exige 10 ou 11 dígitos, DDD brasileiro válido (`11` a `99`), nono dígito obrigatório em celulares e descarta sequências repetidas.
- **Identificação anônima:** Gera e salva `client_uuid` no `localStorage` para visitantes não logados.
- **Manutenção:** Alterações devem ser feitas no código-fonte legível e depois minificadas para este arquivo.

## Documentações Relacionadas

- [Perguntas E Respostas Código Fonte](Perguntas%20E%20Respostas%20Código%20Fonte.md)
- [Notificação De Pergunta Respondida](../Scripts%20Globais/Notificação%20De%20Pergunta%20Respondida.md)
- [Histórico De Notificações](../Scripts%20Globais/Histórico%20De%20Notificações.md)
