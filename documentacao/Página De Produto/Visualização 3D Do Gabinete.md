# Propósito

O script `product/view-3d-gabinete.js` renderiza um modelo 3D interativo do gabinete na página do produto usando Three.js (`0.185.1`), permitindo girar, dar zoom e visualizar acabamentos reais do hardware.

# Como é feito

1. Lê `[data-product-id]` e busca o modelo e a lista de texturas em `https://ninjacollection.setupninjainfo.com.br/modeldata/{productID}?v=20260828-webp-1` (com fallback para `draco.glb` no jsDelivr).
2. Inicializa `WebGLRenderer`, `GLTFLoader`, `DRACOLoader` e `MeshoptDecoder` no canvas `#gc-webgl, #webgl` dentro de `#gc-hero-stage, #hero-stage`.
3. Carrega texturas externas (cor e *normal map*) de `https://npc.setupninja.com.br/` com cache em memória, gera UV planar automático quando ausente, aplica material translúcido em meshes `"glass"` e pinta `"metal-preto"` com a cor de `script[data-hexadecimal]`.
4. Configura rotação automática suave, arraste com trava de eixo, zoom (`Ctrl + Scroll` ou pinça), loading nos botões `.gc-button-buy-product, .gc-product-video-buy` e navegação horizontal na galeria `.gc-principal-img`.

# Regras, detalhes e nuances

- **Economia de recursos:** Pausa o loop de renderização (`60 FPS` alvo) quando a aba fica oculta (`visibilitychange`) ou quando `#gc-hero-stage` sai da área visível (`IntersectionObserver`).
- **Scroll no mobile:** Desbloqueia a rolagem da página se o usuário continuar arrastando para cima após atingir o limite inferior de inclinação do modelo.
- **Retorno vertical no desktop:** Ao soltar o ponteiro fora da área no desktop, o modelo retorna suavemente à posição vertical inicial.

## Documentações Relacionadas

- [Descrição Dinâmica Dos Computadores Versão 2](Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md)
- [Barra Fixa De Compra Ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md)
