# `home/vitrines-segmentadas.js` — Vitrines Segmentadas

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Controla a navegação por abas e a identidade visual das vitrines de **PC Gamer** (avulso) e **PC Completo** na Página Inicial, divididas nos níveis **Starter**, **Advanced** e **Legend**.

---

## 🎯 O que ele faz
1. **Troca suave de abas:** Alterna entre Starter, Advanced e Legend com animação de transição (*fade*) entre as vitrines.
2. **Fundo dinâmico do banner:** Atualiza a imagem de fundo da seção conforme o nível selecionado, com pré-carregamento (*preload*) para evitar piscadas.
3. **Selos por nível:** Injeta ícones e benefícios específicos para Starter, Advanced e Legend.
4. **Carrossel 3D Mobile (`<= 600px`):** Em telas pequenas, transforma os seletores de nível em um carrossel com *swipe*, botões laterais e destaque no card central.

---

## ⚙️ Regras e Nuances Importantes
- **Níveis iniciais padrão:** *PC Gamer* inicia em **Advanced**; *PC Completo* inicia em **Starter**.
- **Scroll automático:** Ao trocar de nível, rola suavemente para centralizar os produtos da aba ativa.
- **Desconexão do Observer:** Desliga o `MutationObserver` assim que configura as duas vitrines ou após 20 segundos.

---

## 🔗 Documentações Relacionadas
- [Dois Produtos por Vitrine Segmentada](Dois%20Produtos%20Por%20Vitrine%20Segmentada.md) — Ajusta a quantidade de colunas dos carrosséis dentro dessas vitrines.
- [Filtro Técnico de Computadores](Filtro%20Técnico%20De%20Computadores.md) — Filtro técnico posicionado na mesma Página Inicial.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Fluxo conjunto das vitrines segmentadas.
