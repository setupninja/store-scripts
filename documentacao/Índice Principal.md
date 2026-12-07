# Documentação dos Scripts — Setup Ninja

Guia direto e objetivo de todos os **25 scripts front-end** ativos na loja virtual Setup Ninja (plataforma Dooca / Bagy).

---

## 📌 O que vai para o repositório remoto?

Conforme o [`.gitignore`](../.gitignore):
- **Ignorados:** `off/` (rascunhos e desativados), `backup/`, `backups/`, `.agents/`, `.vscode/`, `node_modules/`, logs e arquivos de ambiente.
- **Rastreados (25 scripts):** Scripts organizados em `all/`, `blog/`, `collection/`, `home/` e `product/`.

---

## 🗂️ Scripts por Área da Loja

### 🌐 1. Scripts Globais (`all/`)
- [**`all/historico-notificacoes.js`**](Scripts%20Globais/Histórico%20De%20Notificações.md): Sino no cabeçalho com gaveta lateral exibindo o histórico de perguntas e respostas do cliente.
- [**`all/modal-offer.js`**](Scripts%20Globais/Modal%20De%20Oferta.md): Web Component `<offer-modal>` com pop-up de oferta por intenção de saída (*exit-intent*) após 2 minutos em desktop.
- [**`all/notificacao-respondida.js`**](Scripts%20Globais/Notificação%20De%20Pergunta%20Respondida.md): Verifica respostas de perguntas na API e exibe popup e modal estilo chat em qualquer página.
- [**`all/tag-full.js`**](Scripts%20Globais/Etiqueta%20Entrega%20Full.md): Injeta a etiqueta "Entrega FULL" nos cards elegíveis via `localStorage` ou `utm_source=full` (exceto PCs Gamer).

### 📝 2. Blog (`blog/`)
- [**`blog/botoes-monte-seu-pc.js`**](Blog/Botões%20Monte%20Seu%20PC.md): Adiciona chamadas e links com UTM para `/monte-seu-pc` no feed lateral e antes das tags dos artigos.

### 🛍️ 3. Coleções (`collection/`)
- [**`collection/banner-dinamico-bora-jogar-o-que.js`**](Coleções/Banner%20Dinâmico%20Bora%20Jogar%20O%20Quê.md): Monta banner com corte diagonal dos jogos filtrados via `game_label`.
- [**`collection/botao-limpar-filtros.js`**](Coleções/Botão%20Limpar%20Filtros.md): Feature flag mantida versionada (atualmente desativada/vazia).
- [**`collection/remover-banner-computadores-em-game_label.js`**](Coleções/Remover%20Banner%20Em%20Filtro%20De%20Jogos.md): Oculta os banners padrão de `/computadores` quando há filtro por jogos ativo.
- [**`collection/remover-monte-seu-pc-card.js`**](Coleções/Remover%20Card%20Monte%20Seu%20PC.md): Remove o card do "Monte seu PC" da grade comum de computadores prontos.

### 🏠 4. Página Inicial (`home/`)
- [**`home/2-produtos-por-vitrine-segmentada.js`**](Página%20Inicial/Dois%20Produtos%20Por%20Vitrine%20Segmentada.md): Configura a quantidade de produtos por linha no Owl Carousel das vitrines segmentadas.
- [**`home/bora-jogar-o-que.js`**](Página%20Inicial/Quiz%20Bora%20Jogar%20O%20Quê.md): Quiz em 3 passos que recomenda o PC ideal por jogos, orçamento e formato.
- [**`home/filtro-pcs.js`**](Página%20Inicial/Filtro%20Técnico%20De%20Computadores.md): Filtro técnico cruzado com 4 seletores interdependentes (GPU, CPU, RAM e SSD).
- [**`home/vitrines-segmentadas.js`**](Página%20Inicial/Vitrines%20Segmentadas.md): Gerencia as abas (Starter, Advanced e Legend), fundos e carrossel 3D mobile das vitrines.

### 💻 5. Página de Produto (`product/`)
- [**`product/cupom-btn-product.js`**](Página%20De%20Produto/Cupom%20Na%20Página%20De%20Produto.md): Pílula de cupom abaixo do preço PIX que aplica o desconto no carrinho e anima o novo valor.
- [**`product/des-dinamica-pcs-v2.js`**](Página%20De%20Produto/Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md): Versão atual da descrição técnica com peças, destaques tecnológicos, tabela de FPS e YouTube.
- [**`product/desc-dinamica-pc-square.js`**](Página%20De%20Produto/Descrição%20Dinâmica%20Linha%20Square.md): Atualiza imagens das peças e cores de destaque da linha PC Gamer Square conforme a URL.
- [**`product/descricao-dinamica-dos-pcs.js`**](Página%20De%20Produto/Descrição%20Dinâmica%20Dos%20Computadores%20Legada.md): Versão V1 minificada (legada) da descrição dinâmica dos computadores.
- [**`product/estilo-tag-promo.js`**](Página%20De%20Produto/Estilo%20Da%20Etiqueta%20Promocional.md): Aplica cores, texto e tooltip da campanha ativa (`ACTUAL_PROMOTION`) na tag oficial `[data-tag="16987"]`.
- [**`product/ia-widget.js`**](Página%20De%20Produto/Assistente%20De%20Inteligência%20Artificial.md): Chat com IA (Satoshi) em Shadow DOM com recomendações, histórico e integração direta com o carrinho.
- [**`product/mini-banner-info.js`**](Página%20De%20Produto/Mini%20Banner%20Informativo.md): Exibe o mini banner da campanha ativa no produto com *skeleton loading*.
- [**`product/product-action-bar-quando-scroll.js`**](Página%20De%20Produto/Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md): Barra fixa de compra no rodapé ao rolar a página, ajustando os botões flutuantes de WhatsApp e IA.
- [**`product/qa-section-minify.js`**](Página%20De%20Produto/Perguntas%20E%20Respostas%20Minificado.md): Versão de produção minificada do sistema de Perguntas e Respostas.
- [**`product/qa-section-normal.js`**](Página%20De%20Produto/Perguntas%20E%20Respostas%20Código%20Fonte.md): Código-fonte completo e legível do sistema de Perguntas e Respostas.
- [**`product/title-compre-tambem.js`**](Página%20De%20Produto/Título%20Do%20Compre%20Junto.md): Adiciona atributo `title` para exibir nomes completos no widget "Compre Junto".
- [**`product/view-3d-gabinete.js`**](Página%20De%20Produto/Visualização%203D%20Do%20Gabinete.md): Visualizador 3D interativo do gabinete em Three.js com texturas externas e cor do metal dinâmica.

---

## 🔗 Fluxos Integrados
- [**Fluxos Integrados Entre Scripts**](Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md): Detalha como os scripts se conectam em campanhas, vitrines, recomendação por jogos, Perguntas e Respostas e conversão na página de produto.
