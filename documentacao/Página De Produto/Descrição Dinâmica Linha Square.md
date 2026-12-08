# Propósito

O script `product/desc-dinamica-pc-square.js` adapta dinamicamente as fotos dos componentes e as cores de destaque na descrição exclusiva da linha **PC Gamer Square** conforme a cor selecionada na URL.

# Como é feito

1. Extrai a cor da URL após o trecho `geometric-` (`verde`, `preto`, `branco` ou `amarelo`), usando `branco` como fallback.
2. Atualiza o `src` das imagens do gabinete, ângulos do gabinete, placa de vídeo, placa-mãe, memória RAM, SSD, fonte e processador para os arquivos correspondentes àquela cor.
3. Aplica a cor temática nos blocos de detalhe (`#1aff00` para verde, `rgb(0, 97, 223)` para preto, `rgb(255, 255, 255)` para branco e `#fff000` para amarelo).

# Regras, detalhes e nuances

- **Condição de ativação:** Só executa se a URL contiver `pc-gamer-square` e o container `.stpnj-desc-main-div` existir na página.
- **Separação da V2:** A linha Square usa gabinetes geométricos com acabamento visual próprio incompatível com o template padrão de `des-dinamica-pcs-v2.js`.

## Documentações Relacionadas

- [Descrição Dinâmica Dos Computadores Versão 2](Descrição%20Dinâmica%20Dos%20Computadores%20Versão%202.md)
