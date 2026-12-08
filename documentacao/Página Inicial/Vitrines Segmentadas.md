# Propósito

O script `home/vitrines-segmentadas.js` gerencia a troca de abas, fundos visuais e navegação mobile das vitrines da Página Inicial divididas em **PC Gamer** e **PC Completo**, nos níveis **Starter**, **Advanced** e **Legend**.

# Como é feito

1. Monitora a renderização das duas seções via `MutationObserver` até configurar os controles ou atingir 20 segundos.
2. Alterna a exibição entre Starter, Advanced e Legend com transição de opacidade (*fade*) e troca a imagem de fundo do banner (com pré-carregamento prévio).
3. Injeta selos com ícones SVG e benefícios específicos para cada nível.
4. Em telas de até `600px`, converte os seletores de nível em um carrossel 3D com suporte a *touch swipe*, botões anterior/próximo e destaque no item central.

# Regras, detalhes e nuances

- **Níveis iniciais padrão:** A vitrine *PC Gamer* inicia no nível **Advanced**; a vitrine *PC Completo* inicia no nível **Starter**.
- **Scroll de foco:** Ao selecionar um nível, a página rola suavemente para centralizar os produtos da aba correspondente.

## Documentações Relacionadas

- [Dois Produtos Por Vitrine Segmentada](Dois%20Produtos%20Por%20Vitrine%20Segmentada.md)
- [Filtro Técnico De Computadores](Filtro%20Técnico%20De%20Computadores.md)
