# `all/modal-offer.js` — Modal de Oferta (Exit Intent)

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Pop-up de oferta relâmpago implementado como Web Component nativo (`<offer-modal>`) que abre quando o visitante tenta sair do site em computadores.

---

## 🎯 O que ele faz
1. **Detecta intenção de saída:** Quando o cursor sai pelo topo da janela (`clientY <= 0` ou `!event.relatedTarget`), o modal é aberto.
2. **Sorteia uma oferta ativa:** Escolhe aleatoriamente um produto ativo (`on !== false`) da lista global `MODAL_POPUP_PRODUCTS.products` e exibe foto, nome, preço original (`pc`), percentual de desconto e preço à vista no PIX (`p * 0.85`).
3. **Adiciona UTM:** Anexa automaticamente `?utm_source=modal-oferta` ao link do produto.
4. **Área clicável:** Clicar em qualquer parte do conteúdo do modal (exceto no botão de fechar) redireciona na mesma aba (`window.location.href`) para a página do produto.

---

## ⚙️ Regras e Nuances Importantes
- **Tempo mínimo:** O modal só fica elegível após **2 minutos** (`120000ms`) na página. Antes disso, a saída do mouse é ignorada.
- **Apenas Desktop:** Não abre em telas menores ou iguais a 900px (`window.innerWidth <= 900`).
- **Uma vez por sessão:** Grava `sessionStorage.setItem("modal_offer_shown", "true")` ao abrir, evitando reexibição na mesma sessão.
- **Shadow DOM e visual:** HTML e CSS ficam isolados em Shadow Root, com imagem de fundo configurada na campanha e gradiente escuro sobreposto para contraste.

---

## 📦 Variáveis Globais Utilizadas
- `ACTUAL_PROMOTION`: Define a imagem de fundo (`offersPopupBg`), cor base (`rectColor`) e logo da campanha (`logo`).
- `MODAL_POPUP_PRODUCTS`: Lista de produtos elegíveis (`products: [{ n, p, pc, u, i, cn, on }]`) e logo fallback (`logoImg`).
- `FILE_IMG_PREFIX`: Prefixo da URL do CDN onde as imagens estão hospedadas.

---

## 🔗 Documentações Relacionadas
- [Estilo da Etiqueta Promocional](../Página%20De%20Produto/Estilo%20Da%20Etiqueta%20Promocional.md) — Consome as mesmas configurações de `ACTUAL_PROMOTION`.
- [Mini Banner Informativo](../Página%20De%20Produto/Mini%20Banner%20Informativo.md) — Exibe o banner da mesma campanha ativa.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Fluxo unificado de campanhas promocionais.
