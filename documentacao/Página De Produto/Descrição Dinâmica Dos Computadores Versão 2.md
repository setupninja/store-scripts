# Propósito

O script `product/des-dinamica-pcs-v2.js` substitui a descrição simples dos computadores gamer por uma página técnica completa com peças ilustradas, selos de tecnologia, tabela de FPS e vídeo de gameplay.

# Como é feito

1. Lê `document.title` e o SKU em `.product-title .product-reference span.text` para identificar o modelo (incluindo linhas padrão, *PCs Agent* e *By ASUS*).
2. Monitora `.product-description-item div div` via `MutationObserver` (até 20 tentativas a cada 500ms) e injeta o layout completo com variáveis CSS `--sn-*`.
3. Renderiza 4 cards de benefícios, cards das peças com fotos dedicadas, destaques tecnológicos detectados por regex (**DLSS, FSR, Ray Tracing, 3D V-Cache, 80 Plus, AM4**) com acessibilidade (`bindExpandableA11y`), tabela de FPS animada e player do YouTube.
4. Gera link contextual de WhatsApp com saudação pelo horário e nome do PC.

# Regras, detalhes e nuances

- **Condição de ativação e exceções:** Exige `pathname.length >= 4` e `"pc gamer"` ou `"by asus"` no título; modelos `"pc gamer square"` são ignorados, exceto se tiverem `"pc"` e `"by asus"`.
- **Flag `gtOutStock`:** Controla o fallback visual do Ryzen 5 5600GT quando sem estoque (atualmente `false`).
- **Fallback do YouTube:** Exibe thumbnail e botão de abertura caso o iframe do vídeo falhe ou seja bloqueado.

## Documentações Relacionadas

- [Descrição Dinâmica Dos Computadores Legada](Descrição%20Dinâmica%20Dos%20Computadores%20Legada.md)
- [Descrição Dinâmica Linha Square](Descrição%20Dinâmica%20Linha%20Square.md)
- [Barra Fixa De Compra Ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md)
