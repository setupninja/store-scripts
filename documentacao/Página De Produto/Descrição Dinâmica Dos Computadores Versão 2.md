# `product/des-dinamica-pcs-v2.js` — Descrição Dinâmica dos Computadores (Versão 2)

[⬅ Voltar para o Índice Principal](../Índice%20Principal.md)

Versão atual da descrição técnica dos computadores gamer. Transforma a área padrão de descrição em uma vitrine detalhada com peças ilustradas, selos de tecnologia, tabela de FPS e vídeo de gameplay.

---

## 🎯 O que ele faz
1. **Identifica o computador:** Combina o SKU (`.product-title .product-reference span.text`) e o título da página (`document.title`) para carregar a ficha técnica do modelo correspondente (incluindo linhas padrão, *PCs Agent* e *By ASUS*).
2. **Benefícios da loja:** Exibe 4 cards institucionais (pronto para jogar, peças de primeira linha, 1 ano de garantia e suporte vitalício).
3. **Cards de peças:** Mostra fotos e detalhes de Processador, Placa de Vídeo, Placa-Mãe, Memória RAM, Fonte, Gabinete e Water Cooler.
4. **Destaques tecnológicos interativos:** Detecta tecnologias como **DLSS**, **FSR**, **Ray Tracing**, **3D V-Cache**, **80 Plus** e **AM4**, gerando caixas expansíveis acessíveis (`bindExpandableA11y`) e botão para exibir/ocultar todos os destaques.
5. **Tabela de FPS e YouTube:** Exibe estimativas de FPS com barras animadas e player do YouTube com fallback de thumbnail e botão de abertura caso o embed não carregue.
6. **WhatsApp contextual:** Cria link direto para o atendimento com saudação conforme o horário e nome do computador.

---

## ⚙️ Regras e Nuances Importantes
- **Condição de ativação e exceções:** Exige `pathname.length >= 4` e `"pc gamer"` ou `"by asus"` no título. Modelos `"pc gamer square"` são ignorados, exceto se também tiverem `"pc"` e `"by asus"`.
- **Flag de estoque (`gtOutStock`):** Controla o fallback visual do Ryzen 5 5600GT quando fora de estoque (atualmente `false`).
- **MutationObserver com limite:** Tenta localizar `.product-description-item div div` até 20 vezes (a cada 500ms) antes de desconectar.

---

## 🔗 Documentações Relacionadas
- [Descrição Dinâmica dos Computadores (Legada)](Descrição%20Dinâmica%20Dos%20Computadores%20Legada.md) — Versão V1 minificada anterior.
- [Descrição Dinâmica Linha Square](Descrição%20Dinâmica%20Linha%20Square.md) — Script exclusivo para a linha PC Gamer Square.
- [Barra Fixa de Compra ao Rolar](Barra%20Fixa%20De%20Compra%20Ao%20Rolar.md) — Acompanha a rolagem do cliente durante a leitura desta descrição.
- [Fluxos Integrados Entre Scripts](../Fluxos%20Integrados/Fluxos%20Integrados%20Entre%20Scripts.md) — Visão geral das versões de descrição dinâmica.
