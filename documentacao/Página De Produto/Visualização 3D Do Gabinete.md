# `product/view-3d-gabinete.js` — Visualização 3D do Gabinete

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Renderiza um modelo 3D interativo do gabinete na página de produto usando Three.js (`0.185.1`), com texturas externas, vidro translúcido, cor dinâmica do metal e suporte a gestos em desktop e mobile.

---

## 🎯 O que ele faz
1. **Carrega modelo e texturas da API:** Lê `[data-product-id]` e consulta `https://ninjacollection.setupninjainfo.com.br/modeldata/{productID}?v=20260828-webp-1` (com fallback para `draco.glb` no jsDelivr).
2. **Decodifica e renderiza em WebGL:** Usa `GLTFLoader`, `DRACOLoader` e `MeshoptDecoder` no canvas `#gc-webgl, #webgl` dentro de `#gc-hero-stage, #hero-stage`.
3. **Aplica texturas e materiais:**
   - Busca texturas de cor e *normal map* em `https://npc.setupninja.com.br/` com cache local em memória.
   - Gera mapeamento UV planar automático caso a malha não possua coordenadas UV.
   - Aplica material translúcido em partes com `"glass"` no nome e trata transparência em `"print"`.
   - Colore partes `"metal-preto"` com o valor hexadecimal informado em `script[data-hexadecimal]`.
4. **Interação e responsividade:**
   - Rotação automática suave quando ocioso, arraste com trava de eixo (horizontal/vertical) e zoom (`Ctrl + Scroll` ou pinça com dois dedos).
   - No desktop, retorna o modelo à posição vertical ao soltar o ponteiro fora da área.
   - No mobile, desbloqueia a rolagem da página se o usuário continuar arrastando para cima após atingir o limite inferior de inclinação.
5. **Galeria e botão de compra:** Configura estado de *loading* nos botões `.gc-button-buy-product, .gc-product-video-buy` e navegação horizontal por deslize/trackpad na imagem principal (`.gc-principal-img`).

---

## ⚙️ Regras e Nuances Importantes
- **Economia de recursos:** Pausa o loop de renderização (`60 FPS` alvo) quando a aba está oculta (`visibilitychange`) ou o palco sai da área visível (`IntersectionObserver`).
- **Indicador de carregamento:** Oculta `.gc-model-loading` após o carregamento ou exibe mensagem de erro (`.has-error`) se o modelo falhar.
- **Relatório de texturas:** Salva métricas de tamanho das texturas `"print"` em `window.printTextureStorageReport`.

---

## 🔗 Documentações Relacionadas
- [Descrição Dinâmica dos Computadores (Versão 2)](Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md) — Complementa a apresentação visual do produto na mesma página.
- [Barra Fixa de Compra ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md) — Mantém o botão de compra visível após o usuário passar pelo palco 3D.
