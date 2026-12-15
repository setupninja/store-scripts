document.addEventListener('DOMContentLoaded', function () {
    const docTitle = document.title.toLowerCase().trim()
    const pcsNamesExceptions = ["pc gamer square"]
    const isException = pcsNamesExceptions.some(exception => docTitle.includes(exception))
    const ysys = new URL(window.location.href);
    const gtOutStock = false

    if (
        window.location.pathname.length < 4 ||
        (!docTitle.includes("pc gamer") && !docTitle.includes("by asus")) ||
        (isException && !(docTitle.includes("pc") && docTitle.includes("by asus")))
    ) {
        console.log("DESC Return", docTitle)
        return
    }

    console.log("DESC PC Enter")

    const sku = document.querySelector(".product-title .product-reference span.text")
        ?.textContent
        ?.replace(/^REF:\s*/i, "")
        ?.trim()

    console.log(`SKU PC GAMER DESC ${sku}`)

    let finished = false;
    let lastRun = 0;
    let tries = 0;
    const MAX_TRIES = 20;
    const INTERVAL_MS = 500;

    const observer = new MutationObserver(() => {
        if (finished) return;

        const now = Date.now();
        if (now - lastRun < INTERVAL_MS) return;
        lastRun = now;

        tries++;
        if (tries >= MAX_TRIES) {
            observer.disconnect();
            return;
        }

        const container = document.querySelector('.product-description-item div div')
        if (container) {
            container.insertAdjacentHTML('afterend', `

<style>  

.product-description-item {
    line-height: 1.5;
}

.caracts-pc {
    --sn-orange: #ff7300;
    --sn-orange-hover: #ff8b3d;
    --sn-orange-soft: rgba(255, 115, 0, 0.12);
    --sn-orange-border: rgba(255, 115, 0, 0.45);
    --sn-orange-line: rgba(255, 115, 0, 0.75);
    --sn-bg-base: #050505;
    --sn-bg-section: #080706;
    --sn-bg-elevated: #0b0807;
    --sn-bg-card: #0e0c0b;
    --sn-bg-card-default: #0e0c0b;
    --sn-bg-card-active: #14110f;
    --sn-text-primary: #f4f1ee;
    --sn-text-body: #cac6c3;
    --sn-text-secondary: #a9a19a;
    --sn-text-muted: #8f8882;
    --sn-btn-ink: #170a03;
    --sn-border-subtle: rgba(255, 255, 255, 0.08);
    --sn-border-default: rgba(255, 255, 255, 0.12);
    --sn-border-hover: rgba(255, 255, 255, 0.20);
    --sn-font-display: "Barlow Condensed", sans-serif;
    --sn-font-body: "Inter", sans-serif;

    font-family: var(--sn-font-body) !important;
    display: flex;
    flex-direction: column;
    justify-content: center;
    color: var(--sn-text-primary);
    gap: 28px;
}

/* Divisor de Seção Angulado */
.caracts-pc .sn-section-divider {
    position: relative;
    height: 54px;
    margin: 4px 0;
    overflow: hidden;
}

.caracts-pc .sn-section-divider svg {
    display: block;
    width: 100%;
    height: 100%;
}

.caracts-pc .sn-section-divider__line {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
}

.caracts-pc .sn-section-divider__line--main {
    stroke: var(--sn-orange-line);
    stroke-width: 2;
}

.caracts-pc .sn-section-divider__line--soft {
    stroke: rgba(255, 255, 255, 0.16);
    stroke-width: 1;
}

.caracts-pc .sn-section-divider__line--short {
    stroke: rgba(255, 115, 0, 0.32);
    stroke-width: 2;
}

.caracts-pc .sn-section-divider--thin {
    height: 24px;
    margin: 2px 0;
}

.caracts-pc .sn-section-divider--minimal {
    height: 18px;
    margin: 0;
}

.caracts-pc .sn-section-divider__line--thin-main {
    stroke: var(--sn-orange-line);
    stroke-width: 1.4;
}

.caracts-pc .sn-section-divider__line--thin-soft {
    stroke: rgba(255, 255, 255, 0.12);
    stroke-width: 1;
}

.first-row-containers .caract-container {
    height: 430px;
}

.caract-container {
    border-radius: 10px;
    font-size: 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 0;
    background: var(--sn-bg-card-default);
    overflow: hidden;
    border: 1px solid var(--sn-border-default);
    transition: border-color 0.25s ease, transform 0.25s ease;
}

.caract-container:hover {
    border-color: var(--sn-orange-border);
}

.caract-highlight-container {
    top: 12px;
    left: 12px;
    position: absolute;
    width: 32%;
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 12px;
    line-height: 1.2;
    z-index: 2;
}

.caract-highlight-viewer {
    top: 12px;
    right: 12px;
    position: absolute;
    width: 32px;
    height: 32px;
    cursor: pointer;
    background: rgba(11, 9, 8, 0.85);
    border: 1px solid var(--sn-border-default);
    border-radius: 8px;
    padding: 6px;
    z-index: 2;
    transition: border-color 0.2s ease, opacity 0.2s ease;
}

.caract-highlight-viewer:hover {
    border-color: var(--sn-orange-border);
}

.caract-highlight {
    display: grid;
    grid-template-rows: auto 0fr;
    border-radius: 6px;
    border: 1px solid var(--sn-orange-border);
    overflow: hidden;
    transition: grid-template-rows 0.35s ease, border-color 0.25s ease;
}

.caract-highlight.is-hover {
    cursor: pointer;
    grid-template-rows: auto 1fr;
    border-color: var(--sn-orange);
}

.caract-highlight.is-hover .caract-highlight-desc {
    cursor: default;
    padding: 8px 10px 10px;
}

.caract-highlight.is-hover .caract-highlight-header {
    border-bottom: 1px solid var(--sn-border-subtle);
}

.caract-highlight-header {
    font-size: 12px;
    padding: 0 10px;
    height: 34px;
    border-radius: 8px 8px 0 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
}

.caract-highlight-title {
    text-align: center;
    width: 80%;
    margin: 0 !important;
    font-family: var(--sn-font-display);
    font-weight: 800;
    letter-spacing: 0.9px;
    text-transform: uppercase;
    font-size: 14px;
    color: var(--sn-text-primary);
}

.caract-highlight-desc {
    overflow: hidden;
}

.caract-highlight-desc p {
    text-align: center;
    font-family: var(--sn-font-body) !important;
    font-size: 11.5px;
    line-height: 1.45;
    color: var(--sn-text-body);
    margin: 0;
}

.caract-highlight-container .caract-highlight img {
    width: 16px;
    height: 16px;
    object-fit: contain;
}

.caract-image {
    position: relative;
}

.gt-without-stock {
    position: absolute;
    top: 12px;
    left: 12px;
    display: grid;
    grid-template-rows: auto 0fr;
    width: fit-content;
    box-sizing: border-box;
    background: var(--sn-orange);
    color: var(--sn-btn-ink);
    border: 1px solid var(--sn-orange);
    border-radius: 6px;
    overflow: hidden;
    padding: 0;
    z-index: 2;
    cursor: pointer;
    transition: grid-template-rows 0.35s ease, transform 0.25s ease, border-color 0.25s ease;
    font-weight: 800;
    text-align: center;
}

.gt-without-stock:hover,
.gt-without-stock.is-hover {
    grid-template-rows: auto 1fr;
    transform: scale(1.02);
    border-color: #fffaf5;
}

.gt-without-stock-header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 2px;
    padding: 7px 11px;
    width: fit-content;
    cursor: pointer;
    text-align: left;
    font-family: var(--sn-font-display);
    font-weight: 800;
    color: var(--sn-btn-ink);
}

.gt-without-stock-header div {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 4px;
}

.gt-without-stock-header div svg {
    width: 18px;
    height: 18px;
    fill: none;
    stroke: var(--sn-btn-ink);
}

.gt-without-stock-header div span {
    font-family: var(--sn-font-display) !important;
    font-size: 14px;
    letter-spacing: 0.8px;
    text-transform: uppercase;
}

.gt-without-stock-desc {
    overflow: hidden;
    cursor: default;
    width: fit-content;
    max-width: 210px;
    padding: 0 10px;
    transition: padding 0.35s ease;
}

.gt-without-stock:hover .gt-without-stock-desc,
.gt-without-stock.is-hover .gt-without-stock-desc {
    padding: 6px 10px 10px;
}

.gt-without-stock-desc p {
    text-align: left;
    font-family: var(--sn-font-body) !important;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.4;
    color: var(--sn-btn-ink);
    margin: 0 !important;
}

.first-row-containers .caract-image {
    background-color: var(--sn-bg-section);
    width: 100%;
    height: 58%;
    padding: 14px;
    box-sizing: border-box;
}

.first-row-containers .caract-text {
    height: 42%;
}

.second-row-containers .caract-image {
    background-color: #ffffff;
    width: 100%;
    height: 53%;
    padding: 10px;
    box-sizing: border-box;
}

.second-row-containers .caract-text {
    height: 47%;
}

.second-row-containers .caract-highlight-container {
    width: 62%;
    max-width: 210px;
}

.caract-image-img {
    display: block;
    margin: 0 auto;
    max-height: 100%;
    max-width: 100%;
    width: auto;
    object-fit: contain;
}

.caract-text {
    background-color: var(--sn-bg-card);
    border-top: 1px solid var(--sn-border-subtle);
    min-width: 100%;
    font-size: 14px;
    border-radius: 0 0 10px 10px;
    box-sizing: border-box;
    padding: 10px 14px 14px;
    overflow: hidden;
}

.caract-text h2 span.ris {
    text-decoration: line-through;
    opacity: 0.55;
    font-size: 0.82em;
    margin-right: 6px;
    color: var(--sn-text-muted);
}

.caract-text h2 span.upgrade-destaque {
    display: inline-block;
    background: var(--sn-orange);
    color: var(--sn-btn-ink);
    border: 1px solid var(--sn-orange-hover);
    border-radius: 5px;
    padding: 2px 10px;
    white-space: nowrap;
    letter-spacing: 0.6px;
}

.caract-container .caract-text p {
    font-family: var(--sn-font-body) !important;
    font-weight: 400 !important;
    font-size: 14px !important;
    line-height: 1.55 !important;
    color: var(--sn-text-body) !important;
    padding: 0 !important;
    margin: 0 !important;
    text-align: left !important;
}

.caract-text h2 {
    text-align: center;
    font-family: var(--sn-font-display) !important;
    font-weight: 800 !important;
    font-style: normal !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
    line-height: 0.96 !important;
    color: var(--sn-text-primary) !important;
    font-size: 23px !important;
    padding: 0 4px !important;
    margin: 4px 0 10px 0 !important;
}

.first-row-containers {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    margin: 0 auto;
    width: 100%;
}

.second-row-containers {
    display: grid;
    justify-content: center;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin: 0 auto;
    width: 100%;
}

.second-row-containers .caract-container {
    height: 410px;
    width: 100%;
    justify-self: center;
}

.second-row-containers .caract-container.centered {
    grid-column: 2 / span 2;
    justify-self: center;
    max-width: 360px;
}

/* Bloco Editorial: Saiba Mais */
.caracts-pc .saiba-mais-container {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: var(--sn-bg-card-default);
    border-radius: 12px;
    padding: 28px clamp(20px, 4vw, 48px);
    border: 1px solid var(--sn-border-default);
}

.caracts-pc .saiba-mais-container::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--sn-orange);
}

.caracts-pc .sn-decor-tiles {
    position: absolute;
    top: 18px;
    right: 24px;
    width: 130px;
    fill: none;
    stroke: var(--sn-orange);
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.10;
    pointer-events: none;
    user-select: none;
}

.saiba-mais-container > img {
    max-width: clamp(230px, 32vw, 440px);
    padding: 6px 10px 14px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
}

.main-pc-description {
    position: relative;
    z-index: 1;
    font-size: 15px;
    line-height: 1.7;
    color: var(--sn-text-body);
    font-family: var(--sn-font-body);
}

.main-pc-description p {
    margin: 0 0 12px 0;
}

.main-pc-description p:last-child {
    margin-bottom: 0;
}

/* Benefícios */
.caracts-pc .benefits {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    margin: 0 auto;
    width: 100%;
    align-items: stretch;
    padding: 8px 0;
}

.caracts-pc .benefit {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    text-align: center;
    background: var(--sn-bg-card);
    border: 1px solid var(--sn-border-subtle);
    border-radius: 10px;
    padding: 24px 18px;
    transition: border-color 0.2s ease, background 0.2s ease;
}

.caracts-pc .benefit > * {
    position: relative;
    z-index: 1;
}

.caracts-pc .benefit::after {
    content: "";
    position: absolute;
    right: 0;
    bottom: 0;
    width: 136px;
    height: 112px;
    pointer-events: none;
    z-index: 0;
    opacity: 0.14;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='48' viewBox='0 0 28 48'%3E%3Cpath d='M14 0L28 8M28 24L14 32L0 24V8L14 0M14 32V48' fill='none' stroke='%23ff7300' stroke-width='1'/%3E%3C/svg%3E");
    background-size: 28px 48px;
    -webkit-mask-image: radial-gradient(ellipse at 100% 100%, #000 10%, rgba(0, 0, 0, 0.45) 48%, transparent 78%);
    mask-image: radial-gradient(ellipse at 100% 100%, #000 10%, rgba(0, 0, 0, 0.45) 48%, transparent 78%);
}

.caracts-pc .benefit:hover {
    border-color: var(--sn-orange-border);
    background: #120f0d;
}

.caracts-pc .benefit h2 {
    font-size: 22px;
    line-height: 0.96;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    font-family: var(--sn-font-display);
    color: var(--sn-text-primary);
    margin: 14px 0 0;
    font-weight: 800;
}

.caracts-pc .benefit h2::after {
    content: "";
    display: block;
    width: 34px;
    height: 3px;
    margin: 10px auto 12px;
    background: var(--sn-orange);
}

.caracts-pc .benefit p {
    font-size: 13.5px;
    line-height: 1.55;
    color: var(--sn-text-secondary);
    font-family: var(--sn-font-body) !important;
    margin: 0;
}

.caracts-pc .benefit p span {
    font-weight: 700;
    color: var(--sn-orange);
}

.caracts-pc .benefit img {
    width: 76px;
    height: 76px;
    object-fit: contain;
}

/* Observações Finais */
.caracts-pc .observations {
    background: var(--sn-bg-card-default);
    border-radius: 10px;
    padding: 20px clamp(18px, 4vw, 36px);
    border: 1px solid var(--sn-border-default);
    text-align: center;
    font-size: 13px;
    line-height: 1.65;
    color: var(--sn-text-secondary);
    font-weight: 400 !important;
    font-family: var(--sn-font-body);
}

.caracts-pc .observations p {
    margin: 0 0 10px 0;
}

.caracts-pc .observations p:last-child {
    margin-bottom: 0;
}

.caracts-pc .observations a {
    color: var(--sn-orange);
    font-weight: 700;
    text-decoration: none;
    border-bottom: 1px solid var(--sn-orange-border);
}

.caracts-pc .observations a:hover {
    color: var(--sn-orange-hover);
    border-bottom-color: var(--sn-orange-hover);
}

section.caracts-pc .caracts-pc-title,
#confira-desempenho {
    margin: 6px 0 4px;
    font-size: clamp(32px, 4vw, 48px) !important;
    line-height: 0.90 !important;
    text-align: center !important;
    text-transform: uppercase !important;
    font-family: var(--sn-font-display) !important;
    font-weight: 800 !important;
    letter-spacing: 0.4px;
    color: var(--sn-text-primary) !important;
    background: none !important;
    -webkit-text-fill-color: var(--sn-text-primary) !important;
}

section.caracts-pc .caracts-pc-title::after,
#confira-desempenho::after {
    content: "";
    display: block;
    width: 64px;
    height: 3px;
    margin: 12px auto 0;
    background: var(--sn-orange);
}

/* Seção FPS & YouTube */
.fps-table {
    width: 100%;
    font-size: 10px;
}

.caracts-pc .main-section {
    display: flex;
    align-items: center;
    column-gap: 24px;
    margin: 14px auto 0;
    max-width: 1080px;
    width: 100%;
}

.caracts-pc .youtube-column {
    position: relative;
    width: 58%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.caracts-pc .youtube-container {
    position: relative;
    width: 100%;
    aspect-ratio: 16/9;
    background: var(--sn-bg-base);
    border: 1px solid var(--sn-border-default);
    border-radius: 10px;
    overflow: hidden;
}

.caracts-pc .youtube-fallback {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 20px;
    box-sizing: border-box;
    background: #080706;
}

.caracts-pc .youtube-fallback-thumb {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.25;
}

.caracts-pc .youtube-fallback-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    max-width: 340px;
}

.caracts-pc .youtube-fallback-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 20px;
    background: var(--sn-orange);
    color: var(--sn-btn-ink);
    border-radius: 5px;
    font-family: var(--sn-font-display);
    font-weight: 800;
    font-size: 14px;
    letter-spacing: 0.9px;
    text-transform: uppercase;
    text-decoration: none;
    transition: background-color 0.2s ease;
}

.caracts-pc .youtube-fallback-btn:hover {
    background: var(--sn-orange-hover);
}

.caracts-pc .youtube-fallback-note {
    font-size: 12px;
    line-height: 1.45;
    color: var(--sn-text-secondary);
    margin: 0;
}

.table-column {
    width: 42%;
}

.youtube-container iframe {
    border: none;
    width: 100%;
    height: 100%;
    display: block;
}

.fps-table p {
    color: var(--sn-text-primary);
    margin: 0;
}

#fps-obs {
    font-size: 12px;
    line-height: 1.5;
    color: var(--sn-text-muted);
    text-align: center;
    margin: 14px auto 0;
    max-width: 840px;
}

table.fps-table {
    width: 100%;
    border-collapse: separate;
    border-radius: 10px;
    border-spacing: 0;
    border: 1px solid var(--sn-border-default);
    overflow: hidden;
    font-family: var(--sn-font-body);
    color: var(--sn-text-primary);
    background: var(--sn-bg-card);
    margin: 0 auto;
}

#confira-desempenho span {
    color: var(--sn-orange) !important;
    -webkit-text-fill-color: var(--sn-orange) !important;
}

.fps-table th,
.fps-table td {
    text-align: left;
    vertical-align: middle;
}

.fps-table th {
    background-color: #14110f;
    color: var(--sn-orange);
    font-family: var(--sn-font-display);
    font-weight: 800;
    letter-spacing: 1.1px;
    text-transform: uppercase;
    padding: 12px 14px;
    font-size: 13px;
    border-bottom: 1px solid var(--sn-orange-border);
}

.fps-table th:last-child {
    text-align: right;
}

.fps-table tbody tr {
    font-size: 13px;
    transition: background-color 0.2s ease;
}

.fps-table tbody tr:nth-child(even) {
    background: #0e0c0b;
}

.fps-table tbody tr:nth-child(odd) {
    background: #13100e;
}

.fps-table tbody tr:hover {
    background: rgba(255, 115, 0, 0.08);
}

.fps-table tbody td {
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.fps-table tbody tr:last-child td {
    border-bottom: none;
}

.fps-table .fps-game-cell {
    padding: 10px 12px 10px 14px;
    width: 46%;
}

.fps-table .fps-game-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
}

.fps-table .fps-game-logo {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.fps-table .game-img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    display: block;
}

.fps-table .fps-game-name {
    font-family: var(--sn-font-body);
    font-size: 13px;
    font-weight: 600;
    color: var(--sn-text-primary);
    line-height: 1.2;
}

.caracts-pc .fps-table .fps-value {
    padding: 10px 14px 10px 8px;
    width: 54%;
}

.fps-table .fps-value-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 6px;
}

.fps-table .fps-value-hint {
    font-size: 10.5px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: var(--sn-text-muted);
}

.fps-table .fps-value-badge {
    font-family: var(--sn-font-display);
    font-size: 17px;
    font-weight: 800;
    letter-spacing: 0.5px;
    color: var(--sn-text-primary);
    line-height: 1;
}

.fps-table .fps-value-badge strong {
    color: var(--sn-orange);
    font-weight: 900;
}

.fps-table .bar-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    height: 7px;
    background: rgba(255, 255, 255, 0.09);
    border-radius: 999px;
    overflow: hidden;
    position: relative;
}

.fps-table .bar-fill {
    height: 100%;
    background: var(--sn-orange);
    border-radius: 999px;
    transition: width 0.4s ease;
}

.hidden {
    overflow: hidden;
}

@keyframes scalePulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.03); }
    100% { transform: scale(1); }
}

.scalePulse {
    animation: scalePulse 1.6s infinite ease-in-out;
}

@media (prefers-reduced-motion: reduce) {
    .scalePulse,
    .caract-container,
    .caract-highlight,
    .gt-without-stock,
    .caracts-pc .benefit {
        animation: none !important;
        transition: none !important;
    }
}

@media (min-width: 1440px) {
    .second-row-containers .caract-container {
        height: 400px;
    }
}

@media (max-width: 1439px) {
    .second-row-containers .caract-container {
        height: 425px;
    }
}

@media (max-width: 1024px) {
    .first-row-containers {
        grid-template-columns: repeat(1, 1fr);
    }

    .second-row-containers {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .first-row-containers .caract-highlight-container {
        width: 55%;
        max-width: 240px;
    }

    .second-row-containers .caract-container.centered {
        grid-column: 1 / span 2;
        justify-self: center;
    }

    .second-row-containers .caract-container {
        height: 360px;
    }

    .second-row-containers .caract-image {
        height: 50%;
    }

    .second-row-containers .caract-text {
        height: 50%;
    }
}

@media (max-width: 768px) {
    .caracts-pc .benefits {
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
    }

    .caracts-pc .benefit {
        padding: 18px 14px;
    }

    .caracts-pc .benefit img {
        width: 56px;
        height: 56px;
    }

    .second-row-containers .caract-container {
        height: 390px;
    }

    .second-row-containers .caract-container.centered {
        grid-column: 1 / span 2;
        justify-self: center;
    }

    .first-row-containers .caract-image {
        height: 52%;
    }

    .first-row-containers .caract-text {
        height: 48%;
    }

    .second-row-containers .caract-image {
        height: 46%;
    }

    .second-row-containers .caract-text {
        height: 54%;
    }

    .second-row-containers {
        grid-template-columns: repeat(2, 1fr);
    }

    .caracts-pc .main-section {
        flex-direction: column;
        gap: 20px;
    }

    .caracts-pc .table-column,
    .caracts-pc .youtube-column {
        margin: 0 auto;
        width: 100%;
    }

    .caracts-pc .fps-table .fps-value {
        padding-left: 8px;
        padding-right: 8px;
    }
}

@media (max-width: 480px) {
    .first-row-containers .caract-container {
        height: 380px;
    }

    .second-row-containers .caract-container.centered {
        grid-column: 1;
        justify-self: center;
        margin: 0 auto;
        max-width: 100%;
    }

    .second-row-containers {
        grid-template-columns: repeat(1, minmax(0, 1fr));
    }

    .caracts-pc .benefits {
        grid-template-columns: 1fr;
    }

    .fps-table {
        font-size: 9px;
    }

    .caract-highlight-container {
        width: 48%;
        font-size: 12px;
    }

    .caract-highlight p {
        width: 100%;
    }
}

.caracts-pc .caract-highlight-viewer:focus-visible,
.caracts-pc .caract-highlight:focus-visible,
.caracts-pc .gt-without-stock:focus-visible,
.caracts-pc .youtube-fallback-btn:focus-visible,
.caracts-pc .observations a:focus-visible {
    outline: 2px solid var(--sn-orange);
    outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
    .caracts-pc .caract-container,
    .caracts-pc .caract-highlight,
    .caracts-pc .caract-highlight-viewer,
    .caracts-pc .gt-without-stock,
    .caracts-pc .gt-without-stock-desc,
    .caracts-pc .scalePulse {
        transition: none !important;
        animation: none !important;
    }
}

</style>
<section class="caracts-pc" aria-label="Características e desempenho do PC Gamer">

<div class="saiba-mais-container">

    <svg class="sn-decor-tiles" aria-hidden="true" viewBox="0 0 204 70">
        <defs>
            <path id="sn-tile" d="M7 2h48a5 5 0 0 1 5 5v48a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 4 24 23L55 6M7 56l24-23 24 23"/>
        </defs>
        <use href="#sn-tile"/><use href="#sn-tile" x="68"/><use href="#sn-tile" x="136"/>
    </svg>

    <img loading="lazy" src="https://cdn.dooca.store/174137/files/saibamaissobrecomseta.png"
    alt="Saiba mais sobre esse produto" />

    <div class="main-pc-description">

    </div>

</div>

<section class="benefits" aria-label="Benefícios Setup Ninja">

    <div class="benefit">
    <img loading="lazy" src="https://cdn.dooca.store/174137/files/badge3.png" alt="Pronto para jogar"
        title="PC Pronto para jogar" />

    <h2>PRONTO PARA JOGAR</h2>
    <p>O PC Gamer Setup Ninja já chega <span>montado</span> e 100% testado por nossos técnicos. <span>Pronto para
        jogar!</span></p>
    </div>

    <div class="benefit">
    <img loading="lazy" src="https://cdn.dooca.store/174137/files/badge2.png" alt="Qualidade Setup Ninja"
        title="Qualidade garantida" />

    <h2>QUALIDADE SETUP NINJA</h2>
    <p>Utilizamos sempre as <span>melhores peças</span> das <span>melhores marcas.</span></p>
    </div>

    <div class="benefit">
    <img loading="lazy" src="https://cdn.dooca.store/174137/files/badge4.png" alt="Garantia"
        title="Garantia de 1 ANO" />

    <h2>GARANTIA DE 1 ANO</h2>
    <p>Todos os computadores da Setup Ninja possuem <span>12 meses de garantia para todo o Brasil.</span> </p>
    </div>

    <div class="benefit">
    <img loading="lazy" src="https://cdn.dooca.store/174137/files/badge1.png" alt="Experiência Setup Ninja"
        title="Experiência Setup Ninja" />

    <h2>EXPERIÊNCIA SETUP NINJA</h2>
    <p>Também possuímos suporte técnico <span>vitalício</span> pronto a lhe auxiliar a solucionar quaisquer
        problemas.</p>
    </div>

</section>

<div class="sn-section-divider" aria-hidden="true">
    <svg viewBox="0 0 1600 110" preserveAspectRatio="none">
        <path class="sn-section-divider__line sn-section-divider__line--main" d="M0 26H680L810 86H1600"/>
        <path class="sn-section-divider__line sn-section-divider__line--soft" d="M0 48H675L800 104H1600"/>
        <path class="sn-section-divider__line sn-section-divider__line--short" d="M0 76H360"/>
    </svg>
</div>

<h2 class="caracts-pc-title">CARACTERÍSTICAS DO PC GAMER</h2>

</section>
    `);
            const LOGO_SETUP_NINJA = FILE_IMG_PREFIX + "setupninjalogosombra.png"
            const YTB_EMBED_SUFIX = "?autoplay=0&mute=1&controls=1&modestbranding=1&rel=0&enablejsapi=1"
            const VIEWER_OPEN_ICON = FILE_IMG_PREFIX + "olho-aberto-branco.svg"
            const VIEWER_CLOSED_ICON = FILE_IMG_PREFIX + "olho-fechado-branco.svg"

            const COLORS = {
                verde: "#17100c",
                laranja: "#17100c",
                ciano: "#14110f",
                cinza: "#0e0c0b"
            }

            const caractsHighlight = {
                "DLSS": {
                    desc: "Desempenho muito maior com gráficos nítidos, usando inteligência artificial da NVIDIA.",
                    img: "240fpsbranco.svg",
                    regex: /\bRTX\b/i,
                    cor: "verde"
                },
                "FSR": {
                    desc: "Mais FPS sem perder qualidade de imagem, ideal para rodar jogos pesados com melhor desempenho.",
                    img: "240fpsbranco.svg",
                    regex: /\b(RX|GTX|RTX|ARC)\b/i,
                    cor: "laranja"
                },
                "RAY TRACING": {
                    desc: "Iluminação realista nos jogos, com reflexos e sombras que deixam tudo muito mais bonito e imersivo.",
                    img: "cubobranco.svg",
                    regex: /\b(?:RTX|RX\s?[6-9]\d{3,})\b/i,
                    cor: "verde"
                },
                "3D V-CACHE": {
                    desc: "Com a tecnologia de empilhamento de cache, esse processador entrega muito mais FPS nos jogos, especialmente em títulos competitivos e de mundo aberto.",
                    img: "cuboaltbranco.svg",
                    regex: /\bRyzen\s?\d\s?\d{4}X3D\b/i,
                    cor: "ciano"
                },
                "80 PLUS": {
                    desc: "A certificação 80 Plus garante que sua fonte de alimentação oferece alta eficiência e estabilidade, gerando economia na sua conta de energia.",
                    img: "raiobranco.svg",
                    regex: /80\+/,
                    cor: "verde"
                },
                "AM4": {
                    desc: "O soquete AM4 da AMD é a melhor plataforma para quem busca longevidade e custo benefício, pois suporta mais de 100 processadores únicos, abrindo uma margem incomparável para upgrades futuros.",
                    img: "amdbranco2.svg",
                    regex: /A320|A520|B450/i,
                    cor: "laranja"
                }
            }
            const caractsHighlightEntries = Object.entries(caractsHighlight)

            const data = [
                {
                    name: "Shadow I", cpu: "Intel i5 3470", gpu: "HD Graphics 2500", fonte: "500W", mobo: "H61", gabinete: "MidTowerPreto", tier: "B"
                },
                {
                    name: "Shadow II", cpu: "Intel i5 3470", gpu: "GT 730", fonte: "500W", mobo: "H61", gabinete: "MidTowerPreto", tier: "B"
                },
                {
                    name: "Shadow III", cpu: "Intel i5 3470", gpu: "RX 550", fonte: "500W", mobo: "H61", gabinete: "MidTowerPreto", tier: "B", fps: [
                        "sreZy8g4RtQ", !0
                    ]
                },
                {
                    name: "Nordic I", cpu: "Intel i5 3470", gpu: "HD Graphics 2500", fonte: "500W", mobo: "H61", gabinete: "MidTowerBranco", tier: "B"
                },
                {
                    name: "Nordic II", cpu: "Intel i5 3470", gpu: "GT 730", fonte: "500W", mobo: "H61", gabinete: "MidTowerBranco", tier: "B"
                },
                {
                    name: "Storm I", cpu: "Intel i7 2600K", gpu: "HD Graphics 3000", fonte: "500W", mobo: "H61", gabinete: "MidTowerPreto", tier: "B"
                },
                {
                    name: "Storm II", cpu: "Intel i7 2600K", gpu: "GT 730", fonte: "500W", mobo: "H61", gabinete: "MidTowerPreto", tier: "B"
                },
                {
                    name: "Blade I", cpu: "Intel i5 3470", gpu: "HD Graphics 2500", fonte: "500W", mobo: "H61", gabinete: "GB1787", tier: "B"
                },
                {
                    name: "Blade II", cpu: "Intel i5 3470", gpu: "GT 730", fonte: "500W", mobo: "H61", gabinete: "GB1787", tier: "B"
                },
                {
                    name: "Blade III", cpu: "Intel i5 3470", gpu: "RX 550", fonte: "500W", mobo: "H61", gabinete: "GB1787", tier: "A", fps: [
                        "sreZy8g4RtQ", !0
                    ]
                },
                {
                    name: "Blade IV", cpu: "Intel i5 3470", gpu: "GTX 1050 Ti", fonte: "500W", mobo: "H61", gabinete: "GB1787", tier: "A", fps: [
                        "05hMTZAaXkY", !0
                    ]
                },
                {
                    name: "Blade V", cpu: "Intel i5 3470", gpu: "RX 580", fonte: "500W", mobo: "H61", gabinete: "GB1787", tier: "S", fps: [
                        "oGpRbW7QCYo", !0
                    ]
                },
                {
                    name: "Revenger I", cpu: "Intel i7 2600K", gpu: "HD Graphics 3000", fonte: "500W", mobo: "H61", gabinete: "GB1787", tier: "A"
                },
                {
                    name: "Revenger II", cpu: "Intel i7 2600K", gpu: "GT 730", fonte: "500W", mobo: "H61", gabinete: "GB1787", tier: "A"
                },
                {
                    name: "Titan", cpu: "Intel i5 4440", gpu: "HD Graphics 4600", fonte: "500W", mobo: "H81", gabinete: "MidTowerPreto", tier: "B"
                },
                {
                    name: "Kratos IV", cpu: "Ryzen 5 4500", gpu: "RTX 3050", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "A", fps: [
                        "FOVQuHdLbPY", !0
                    ]
                },
                {
                    name: "Kratos II", cpu: "Ryzen 5 4500", gpu: "GTX 1050 Ti", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "A", fps: [
                        ""
                    ]
                },
                {
                    name: "Kratos III", cpu: "Ryzen 5 4500", gpu: "RX 580", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "A", fps: [
                        "anlXC16RMT0", !0
                    ]
                },
                {
                    name: "Kratos I", cpu: "Ryzen 5 4500", gpu: "RX 550", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "A", fps: [
                        "HpN6ybWsNqw", !0
                    ]
                },
                {
                    name: "Kratos V", cpu: "Ryzen 5 4500", gpu: "RX 6600", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "S", fps: [
                        "ceo9E676VN4", !0
                    ]
                },
                {
                    name: "Kratos VI", cpu: "Ryzen 5 4500", gpu: "RTX 3060", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "S", fps: [
                        "2Fy7sriryFc", !0
                    ]
                },
                {
                    name: "Kratos VII", cpu: "Ryzen 5 4500", gpu: "RTX 5050", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "S", fps: [
                        "4Xp3fPINmcs", !1
                    ]
                },
                {
                    name: "Kratos VIII", cpu: "Ryzen 5 4500", gpu: "RTX 5060", fonte: "600W80+", mobo: "B450", gabinete: "AquarioPreto", tier: "S", fps: [
                        "-j5hSZbrMzw", !1
                    ]
                },
                {
                    name: "Kratos IX", cpu: "Ryzen 5 4500", gpu: "RTX 5060 Ti", fonte: "600W80+", mobo: "B450", gabinete: "AquarioPreto", tier: "S", fps: [
                        "wupKyWpaIgA", !1
                    ]
                },
                {
                    name: "Sten III", cpu: "Ryzen 5 4500", gpu: "RX 580", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCornerPreto", tier: "A", fps: [
                        "anlXC16RMT0", !0
                    ]
                },
                {
                    name: "Sten IV", cpu: "Ryzen 5 4500", gpu: "RTX 3050", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCornerPreto", tier: "A", fps: [
                        "FOVQuHdLbPY", !0
                    ]
                },
                {
                    name: "Sten V", cpu: "Ryzen 5 4500", gpu: "RX 6600", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCornerPreto", tier: "S", fps: [
                        "ceo9E676VN4", !0
                    ]
                },
                {
                    name: "Aric V", cpu: "Ryzen 5 5500", gpu: "RX 6600", fonte: "600W80+", mobo: "A520", gabinete: "AquarioCornerPreto", tier: "S", fps: [
                        "BiYp-lr38Xc", !0
                    ]
                },
                {
                    name: "Aric VI", cpu: "Ryzen 5 5500", gpu: "RTX 3060", fonte: "600W80+", mobo: "A520", gabinete: "AquarioCornerPreto", tier: "S", fps: [
                        "_yMwYxWZXzk", !0
                    ]
                },
                {
                    name: "Aric VII", cpu: "Ryzen 5 5500", gpu: "RTX 5060", fonte: "600W80+", mobo: "A520", gabinete: "AquarioCornerPreto", tier: "S", fps: [
                        "-j5hSZbrMzw", !0
                    ]
                },
                {
                    name: "Ivar", cpu: "Ryzen 7 5700G", gpu: "Vega 8", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCornerPreto", tier: "A", fps: [
                        "Oi_4EAto-Nk", !0
                    ]
                },
                {
                    name: "Olav", cpu: "Ryzen 5 5600GT", gpu: "Vega 7", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCornerPreto", tier: "A", fps: [
                        "-GYV5mvNpLs", !0
                    ]
                },
                {
                    name: "Magnus", cpu: "Ryzen 5 5600GT", gpu: "Vega 8", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCurvoPreto", tier: "A", fps: [
                        "Oi_4EAto-Nk", !0
                    ]
                },
                {
                    name: "Erik", cpu: "Ryzen 7 5700G", gpu: "Vega 8", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCurvoPreto", tier: "A", fps: [
                        "Oi_4EAto-Nk", !0
                    ]
                },
                {
                    name: "Ragnar III", cpu: "Ryzen 5 4500", gpu: "RX 580", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCurvoPreto", tier: "A", fps: [
                        "anlXC16RMT0", !0
                    ]
                },
                {
                    name: "Ragnar IV", cpu: "Ryzen 5 4500", gpu: "RTX 3050", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCurvoPreto", tier: "A", fps: [
                        "FOVQuHdLbPY", !0
                    ]
                },
                {
                    name: "Ragnar V", cpu: "Ryzen 5 4500", gpu: "RX 6600", fonte: "500W80+", mobo: "A520", gabinete: "AquarioCurvoPreto", tier: "S", fps: [
                        "ceo9E676VN4", !0
                    ]
                },
                {
                    name: "Thor V", cpu: "Ryzen 5 5500", gpu: "RX 6600", fonte: "600W80+", mobo: "A520", gabinete: "AquarioCurvoPreto", tier: "S", fps: [
                        "BiYp-lr38Xc", !0
                    ]
                },
                {
                    name: "Thor VI", cpu: "Ryzen 5 5500", gpu: "RTX 3060", fonte: "600W80+", mobo: "A520", gabinete: "AquarioCurvoPreto", tier: "S", fps: [
                        "_yMwYxWZXzk", !0
                    ]
                },
                {
                    name: "Thor VII", cpu: "Ryzen 5 5500", gpu: "RTX 5060", fonte: "600W80+", mobo: "A520", gabinete: "AquarioCurvoPreto", tier: "S", fps: [
                        "-j5hSZbrMzw", !0
                    ]
                },
                {
                    name: "Loki I", cpu: "Ryzen 7 5700X", gpu: "RX 580", fonte: "600W80+", mobo: "B450", gabinete: "AquarioPreto", waterCooler: "Water Cooler 120mm", tier: "S", fps: [
                        "iA5ioypfAsQ", !0
                    ]
                },
                {
                    name: "Loki II", cpu: "Ryzen 7 5700X", gpu: "RTX 3050", fonte: "600W80+", mobo: "B450", gabinete: "AquarioPreto", waterCooler: "Water Cooler 120mm", tier: "S", fps: [
                        "ysq-XzxT-vM", !0
                    ]
                },
                {
                    name: "Loki III", cpu: "Ryzen 7 5700X", gpu: "RTX 3060", fonte: "600W80+", mobo: "B450", gabinete: "AquarioPreto", waterCooler: "Water Cooler 120mm", tier: "S", fps: [
                        "XONaCO_77YE", !0
                    ]
                },
                {
                    name: "Loki IV", cpu: "Ryzen 7 5700X", gpu: "RTX 5060", fonte: "600W80+", mobo: "B450", gabinete: "AquarioPreto", waterCooler: "Water Cooler 120mm", tier: "S", fps: [
                        "9_hY7XHbGvU", !0
                    ]
                },
                {
                    name: "Loki V", cpu: "Ryzen 7 5700X", gpu: "RTX 5060 Ti", fonte: "600W80+", mobo: "B550", gabinete: "AquarioPreto", waterCooler: "Water Cooler 120mm", tier: "S", fps: [
                        "vA2xcP2tkPg", !0
                    ]
                },
                {
                    name: "Magneto", cpu: "Ryzen 7 5700G", gpu: "Vega 8", fonte: "500W80+", mobo: "A520", gabinete: "AquarioBranco", tier: "A", fps: [
                        "Oi_4EAto-Nk", !0
                    ]
                },
                {
                    name: "Thanos", cpu: "Ryzen 5 5600GT", gpu: "Vega 7", fonte: "500W80+", mobo: "A520", gabinete: "AquarioBranco", tier: "A", fps: [
                        "-GYV5mvNpLs", !0
                    ]
                },
                {
                    name: "Lexus", cpu: "Ryzen 7 5700G", gpu: "Vega 8", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "A", fps: [
                        "Oi_4EAto-Nk", !0
                    ]
                },
                {
                    name: "Box", cpu: "Ryzen 3 3200G", gpu: "Vega 8", fonte: "500W80+", mobo: "A320", gabinete: "AquarioBranco", tier: "A", fps: [
                        "AvlfFnnp614", !0
                    ]
                },
                {
                    name: "Odim", cpu: "Ryzen 3 3200G", gpu: "Vega 8", fonte: "500W80+", mobo: "A320", gabinete: "AquarioPreto", tier: "A", fps: [
                        "AvlfFnnp614", !0
                    ]
                },
                {
                    name: "Trigger", cpu: "Ryzen 5 5600GT", gpu: "Vega 7", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "A", fps: [
                        "-GYV5mvNpLs", !0
                    ]
                },
                {
                    name: "Freya I", cpu: "Ryzen 5 5500X3D", gpu: "RX 6600", fonte: "500W80+", mobo: "A520", gabinete: "AquarioBranco", tier: "S", fps: [
                        "Mvhw77cbu5s", !0
                    ]
                },
                {
                    name: "Pegasus II", cpu: "Ryzen 5 5500X3D", gpu: "RX 6600", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "S", fps: [
                        "Mvhw77cbu5s", !0
                    ]
                },
                {
                    name: "Pegasus I", cpu: "Ryzen 5 5500X3D", gpu: "RX 580", fonte: "500W80+", mobo: "A520", gabinete: "AquarioPreto", tier: "S", fps: [
                        "FVA03bwEfpg", !0
                    ]
                },
                {
                    name: "Square", cpu: "Ryzen 5 5500X3D", gpu: "RTX 5060", fonte: "650W80+", mobo: "B550", gabinete: "SquareBranco", tier: "S", fps: [
                        "9_hY7XHbGvU", !1
                    ]
                },
                {
                    name: "Fritz", cpu: "Ryzen 5 5600GT", gpu: "Vega 7", fonte: "500W", mobo: "A520", gabinete: "MidTowerPreto", tier: "A", fps: [
                        "-GYV5mvNpLs", !0
                    ]
                },
                {
                    name: "Kirk III", cpu: "Ryzen 5 5500", gpu: "RX 580", fonte: "500W", mobo: "A520", gabinete: "MidTowerPreto", tier: "A", fps: [
                        "dYf0JYRy1Dg", !0
                    ]
                },
                {
                    name: "Sfinx", cpu: "Ryzen 5 5500", gpu: "RX 7600", fonte: "500W80+", mobo: "A520", gabinete: "MegalonPreto", tier: "S",
                    fps: [
                        "ZMvr4zWc05Q", !0
                    ]
                },
                {
                    name: "Stream", cpu: "Ryzen 5 5500", gpu: "RX 7600", fonte: "500W80+", mobo: "A520", gabinete: "NightGroddPreto", tier: "S",
                    fps: [
                        "ZMvr4zWc05Q", !0
                    ]
                },
                {
                    name: "Upper", cpu: "Ryzen 5 5500", gpu: "RX 7600", fonte: "650W80+", mobo: "A520", gabinete: "NightGroddPreto", tier: "S",
                    fps: [
                        "ZMvr4zWc05Q", !0
                    ]
                },
                {
                    name: "VeroX", cpu: "Ryzen 5 5500", gpu: "RX 7600", fonte: "650W80+", mobo: "A520", gabinete: "MancerCV700b", tier: "S", fps: [
                        "ZMvr4zWc05Q", !0
                    ]
                },
                {
                    name: "PC Agent Computer Powered By Asus, RTX 5070 Ti 16GB, AMD Ryzen 5700X, 32GB DDR4, SSD Nvme 1TB", cpu: "Ryzen 7 5700X", gpu: "RTX 5070 Ti", fonte: "850W80+", mobo: "B550", gabinete: "MSIPanoM100R", waterCooler: "Water Cooler 360mm", tier: "S", fps: [
                        "SN1o3xZlYEM", !0
                    ]
                },
                {
                    name: "PC Agent Computer Powered By Asus, RTX 5060 Ti 16GB, AMD Ryzen 5700X, 32GB DDR4, SSD Nvme 1TB", cpu: "Ryzen 7 5700X", gpu: "RTX 5060 Ti", fonte: "850W80+", mobo: "B550", gabinete: "MSIPanoM100R", waterCooler: "Water Cooler 360mm", tier: "S", fps: [
                        "6VnRwbLd-J0", !0
                    ]
                },
                {
                    name: "GB1749", cpu: "Ryzen 3 3200G", gpu: "Vega 8", fonte: "500W80+", mobo: "A320", gabinete: "MidTowerPreto", tier: "A", fps: [
                        "AvlfFnnp614", !0
                    ]
                },

                // POR SKU
                {
                    alias: "By Thermaltake", sku: "17543218718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5070", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "BR_ukNXS-UI", !0
                    ]
                },
                {
                    alias: "By Thermaltake", sku: "17643218718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5070", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "BR_ukNXS-UI", !0
                    ]
                },
                {
                    alias: "By Thermaltake", sku: "17543214718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5060 Ti", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "MK5JpoI1QDA", !0
                    ]
                },
                {
                    alias: "By Thermaltake", sku: "17643214718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5060 Ti", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "MK5JpoI1QDA", !0
                    ]
                },


                {
                    alias: "By Thermaltake", sku: "17643213718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5060", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "CIp5E3cicZs", !0
                    ]
                },
                {
                    alias: "By Thermaltake", sku: "17543213718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5060", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "CIp5E3cicZs", !0
                    ]
                },
                {
                    alias: "By Thermaltake", sku: "17541618718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5070", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "BR_ukNXS-UI", !0
                    ]
                },
                {
                    alias: "By Thermaltake", sku: "17641618718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5070", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "BR_ukNXS-UI", !0
                    ]
                },


                {
                    alias: "By Thermaltake", sku: "17641614718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5060 Ti", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "MK5JpoI1QDA", !0
                    ]
                },
                {
                    alias: "By Thermaltake", sku: "17541614718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5060 Ti", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "MK5JpoI1QDA", !0
                    ]
                },
                {
                    alias: "By Thermaltake", sku: "17541613718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5060", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "CIp5E3cicZs", !0
                    ]
                },
                {
                    alias: "By Thermaltake", sku: "17641613718PR", cpu: "Ryzen 7 5700X", gpu: "RTX 5060", fonte: "650W80+", mobo: "B550", gabinete: "GabineteThermaltake", tier: "S", fps: [
                        "CIp5E3cicZs", !0
                    ]
                },


                {
                    name: "SETUP NINJA", cpu: "PROCESSADOR SETUP NINJA", gpu: "PLACA DE VÍDEO SETUP NINJA", fonte: "500W", mobo: "PLACA MÃE SETUP NINJA", gabinete: "GABINETE SETUP NINJA", tier: "A"
                }
            ]


            const pcNameFromTitle = document.title.replace(/setup ninja/gi, "").trim()
            const normalizedTitle = pcNameFromTitle.toLowerCase()
            const normalizedSku = sku?.toLowerCase()

            // Primeiro procura todos os nomes no título. Os nomes maiores têm
            // prioridade para evitar que "Shadow I" seja escolhido para "Shadow II".
            let selectedPc
            let selectedPcNameLength = -1

            for (const pc of data) {
                if (
                    pc.name &&
                    pc.name.length > selectedPcNameLength &&
                    normalizedTitle.includes(pc.name.toLowerCase())
                ) {
                    selectedPc = pc
                    selectedPcNameLength = pc.name.length
                }
            }

            // Se nenhum nome estiver no título, procura um item cuja chave `sku`
            // corresponda ao SKU exibido na página. Esse item não precisa ter `name`.

            console.log(`SELECTED PC ANTES ${selectedPc}`)

            if (!selectedPc && normalizedSku) {
                console.log("ENTROU FIND 1")
                selectedPc = data.find(pc =>
                    pc.sku != null &&
                    String(pc.sku).trim().toLowerCase() === normalizedSku
                )

                console.log(`SELECTED POS FIND ${selectedPc}`)

                // O restante do script usa `name` para textos de exibição.
                // Preserva o objeto de `data` e usa o título apenas em tempo de execução.
                if (selectedPc && !selectedPc.name) {
                    console.log(`ENTROU FIND 2 ${selectedPc}`)
                    selectedPc = { ...selectedPc, name: sku }
                }

                console.log(`FIM FIND 1 ${selectedPc}`)
            }

            if (!selectedPc) {
                console.log(`ENTROU FIND 2 ${selectedPc}`)
                selectedPc = data.find(item => item.name === "SETUP NINJA")
                // /\ tentativa de fallback acima. Se quebrar, apague /\ e descomente \/:
                //return;
            }

            console.log("SELECTEDPC: ")
            console.log(selectedPc)

            const hora = new Date().getHours()
            let periodo
            if (hora >= 5 && hora <= 11) {
                periodo = "Bom dia!"
            }
            else if (hora >= 12 && hora <= 17) {
                periodo = "Boa noite!"
            }
            else {
                periodo = "Boa noite!"
            }
            const linkWhatsaapp = `https://api.whatsapp.com/send?l=pt_br&phone=5521980115833&text=${periodo} Gostaria de saber mais informações sobre o Pc gamer ${selectedPc.name}`

            const ramRegex = /\b(\d+)\s*GB\s*RAM\b/i;
            const ddrRegex = /\b(\d+)\s*GB\s*DDR/i;

            const match = pcNameFromTitle.match(ramRegex) || pcNameFromTitle.match(ddrRegex);

            const ramGb = match ? match[1] : 16

            selectedPc.ram = ramGb + "GB"

            const descs = {
                "Intel i5 3-4gen": `O Intel Core ${selectedPc?.cpu?.split("Intel ")[1]} é um processador de ótimo desempenho, com capacidade para rodar muitos jogos. Com 4 núcleos e 4 threads, oferece uma boa relação custo-benefício.`,

                "Intel i7 2600": `O Intel Core ${selectedPc?.cpu?.split("Intel ")[1]} é um processador de alto desempenho, com capacidade para rodar muitos jogos. Com 4 núcleos e 8 threads, oferece uma ótima relação custo-benefício.`,

                "3D V-CACHE_SUFIX": `Possui a tecnologia 3D V-Cache™ da AMD, que aumenta drasticamente o FPS nos jogos.`,

                "Ryzen 3": `O ${selectedPc?.cpu} é um processador de alto desempenho, com capacidade para rodar jogos modernos e multi tarefas. Com 4 núcleos e 4 threads, oferece uma ótima relação custo-benefício.`,

                "Ryzen 5": `O ${selectedPc?.cpu} é um processador de alto desempenho, ideal para tarefas complexas e jogos modernos. Com 6 núcleos e 12 threads, oferece uma ótima relação custo-benefício.`,

                "Ryzen 7": `O ${selectedPc?.cpu} é um processador de altíssimo desempenho, ideal para multi tarefas pesadas e jogos modernos. Com 8 núcleos e 16 threads, oferece uma ótima relação custo-benefício.`,

                "RTX 5060 Ti": "A GeForce RTX 5060 Ti é uma placa de vídeo de altíssima performance, perfeita para jogos em 2K e 4K. Com memória GDDR7, Ray Tracing e DLSS 4, proporciona gráficos detalhados e desempenho fluido.",

                "RTX 5060": "A RTX 5060 é uma placa de vídeo de alta performance, perfeita para jogos modernos em Full HD Ultra e 2K. Com 8GB de memória GDDR7 e tecnologias como Ray Tracing e DLSS, proporciona gráficos detalhados e desempenho fluido.",

                "RTX 5070 Ti": "A GeForce RTX 5070 Ti é uma placa de vídeo de altíssima performance, perfeita para jogos em 2K e 4K. Com 16GB de memória GDDR7, Ray Tracing e DLSS 4, proporciona gráficos detalhados e desempenho fluido.",

                "RTX 5070": "A RTX 5070 é uma placa de vídeo de altíssima performance, perfeita para jogos em 2K e 4K. Com 12GB de memória GDDR7 e tecnologias como Ray Tracing e DLSS, proporciona gráficos detalhados e desempenho fluido.",

                "RTX 3060": "A RTX 3060 é uma placa de vídeo de alta performance, perfeita para jogos em Full HD e 2K. Com 12GB de memória GDDR6 e tecnologias como Ray Tracing e DLSS, proporciona gráficos detalhados e desempenho fluido.",

                "RTX 3050": "A RTX 3050 é uma placa de vídeo de alta performance, perfeita para jogos em Full HD. Com 6GB de memória GDDR6 e tecnologias como Ray Tracing e DLSS, proporciona gráficos detalhados e desempenho fluido.",

                "GTX 1050 Ti": "A GTX 1050 Ti é uma placa de vídeo de alta performance, perfeita para jogos em HD. Com 4GB de memória GDDR5, proporciona gráficos detalhados e desempenho fluido.",

                "RX 7600": "A Radeon RX 7600 é uma placa de vídeo de alta performance, perfeita para jogos em Full HD e 2K. Com 8GB de memória GDDR6, Ray Tracing e tecnologia FSR, proporciona gráficos detalhados e desempenho fluido.",

                "RX 6600": "A RX 6600 é uma placa de vídeo de alta performance, perfeita para jogos em Full HD. Com 8GB de memória GDDR6, proporciona gráficos detalhados e desempenho fluido.",

                "RX 580": "A RX 580 é uma placa de vídeo de alta performance, perfeita para jogos em Full HD. Com 8GB de memória GDDR6, proporciona gráficos detalhados e desempenho fluido.",

                "RX 550": "A RX 550 é uma placa de vídeo de alta performance, perfeita para jogos em HD. Com 4GB de memória GDDR5, proporciona gráficos detalhados e desempenho fluido.",

                "GT 730": "A GT 730 é uma placa de vídeo de boa performance, ideal para jogos em HD. Com 4GB de memória GDDR3, proporciona gráficos detalhados e desempenho fluido.",

                "GT 610": "A GT 610 é uma placa de vídeo de boa performance, ideal para jogos em HD. Com 2GB de memória GDDR3, proporciona gráficos detalhados e desempenho fluido.",

                "Vega 7": "A Radeon Vega 7 é um gráfico integrado de alta perfomance, ideal para jogos em HD. Com 7 núcleos gráficos, proporciona gráficos detalhados e desempenho fluido.",

                "Vega 8": "A Radeon Vega 8 é um gráfico integrado de alta performance, ideal para jogos em HD e Full HD. Com 8 núcleos gráficos operando a 2000 MHz, proporciona gráficos detalhados, suporte a FSR e excelente fluidez em jogos.",

                "HD Graphics": "O Intel HD Graphics é um gráfico integrado de boa performance, ideal para jogos em HD.",

                "Curvo": "O gabinete oferece um design moderno com excelente fluxo de ar, ideal para manter os componentes do seu PC refrigerados, lateral de vidro temperado com detalhe curvo e suportando até 7 fans.",

                "Corner": "O gabinete oferece um design moderno com excelente fluxo de ar, ideal para manter os componentes do seu PC refrigerados, lateral de vidro temperado com detalhe angulado e suportando até 9 fans.",

                "Aquario": "O gabinete oferece um design moderno com excelente fluxo de ar, ideal para manter os componentes do seu PC refrigerados, lateral de vidro temperado e suportando até 7 fans.",

                "Square": "O gabinete oferece um design moderno com excelente fluxo de ar, ideal para manter os componentes do seu PC refrigerados, lateral de vidro temperado e suportando até 10 fans.",

                "GB1787": "O gabinete oferece um design moderno, compacto e com excelente fluxo de ar, ideal para manter os componentes do seu PC refrigerados, lateral de vidro temperado e suportando até 5 fans.",

                "MidTower": "O gabinete é ideal para quem busca espaço e refrigeração, lateral em vidro temperado e suportando até 4 fans.",

                "GabineteThermaltake": "O Gabinete Gamer Thermaltake View 380 é uma escolha robusta para quem busca estilo e resistência. Com estrutura em aço de alta resistência e lateral em vidro temperado, oferece visual moderno e proteção reforçada para seus componentes.",

                "MegalonPreto": "O Gabinete Gamer Clanm Megalon Night é um mini tower em aço SPCC com painel lateral em vidro de 3 mm, suporte para placas-mãe mini-ITX e mATX e até 5 ventoinhas (3 inclusas).",

                "NightGroddPreto": "O Gabinete Gamer Clanm Night Grodd é um mini tower em aço SPCC com painéis em vidro temperado de 3 mm, suporte para placas-mãe Mini-ITX e mATX e até 7 ventoinhas (5 inclusas).",

                "MSIPanoM100R": "O Gabinete Gamer MSI MAG PANO M100R PZ é um mini tower com vidro temperado panorâmico de 270°, suporte a placas Micro-ATX Back-connect, water cooler de até 360 mm e até 10 ventoinhas (4 ARGB inclusas).",

                "GABINETE SETUP NINJA": "O gabinete oferece um design moderno, compacto e com excelente fluxo de ar, ideal para manter os componentes do seu PC refrigerados, lateral de vidro temperado e suportando fans adicionais.",

                "A520": "A placa-mãe A520 é uma excelente opção para montar um PC com processadores AMD AM4 Ryzen. Suporta memória DDR4, armazenamento M.2 e PCI Express 3.0.",

                "A320": "A placa-mãe A320 é uma excelente opção para montar um PC com processadores AMD AM4 Ryzen. Suporta memória DDR4, armazenamento M.2 e PCI Express 3.0.",

                "B450": "A placa-mãe B450 é uma excelente opção para montar um PC com processadores AMD AM4 Ryzen de última geração. Suporta memória DDR4, armazenamento M.2 e PCI Express 3.0.",

                "B550": "A placa-mãe B550 é uma excelente opção para montar um PC com processadores AMD AM4 Ryzen de última geração. Suporta memória DDR4, armazenamento M.2 e PCI Express 4.0.",

                "H61": "A placa-mãe H61 é uma excelente opção para montar um PC com processadores Intel de até 3ª geração. Suporta memória DDR3 e PCI Express 3.0.",

                "H81": "A placa-mãe H81 é uma excelente opção para montar um PC com processadores Intel de até 4ª geração. Suporta memória DDR3 e PCI Express 3.0.",

                "500W80+": "A fonte 500W possui certificado 80 Plus, garantindo energia estável para todos os componentes do seu PC, assegurando menor desperdício de energia e margem para upgrades futuros.",

                "650W80+": "A fonte 650W possui certificado 80 Plus, garantindo energia estável para todos os componentes do seu PC, assegurando menor desperdício de energia e margem para upgrades futuros.",

                "600W80+": "A fonte 600W possui certificado 80 Plus, garantindo energia estável para todos os componentes do seu PC, assegurando menor desperdício de energia e margem para upgrades futuros.",

                "850W80+": "A fonte 850W possui certificado 80 Plus Gold, PFC Ativo e é Full Modular.",

                "Water Cooler": `O Water Cooler de ${selectedPc?.waterCooler?.split(" ")[2] || ""} oferece uma refrigeração eficiente para o processador, mantendo temperaturas baixas mesmo em uso intenso, além de proporcionar um visual moderno ao seu PC.`,

                "500W": "A fonte 500W garante energia estável para todos os componentes do seu PC, assegurando menor desperdício de energia e segurança para o sistema.",

                "16GB": "Com 16GB de memória RAM, seu PC terá capacidade suficiente para multitarefas, jogos modernos e aplicações pesadas, garantindo fluidez e desempenho.",

                "8GB": "Com 8GB de memória RAM, seu PC terá capacidade suficiente para trabalho e jogos, garantindo fluidez e desempenho.",

                "PROCESSADOR SETUP NINJA": "O processador garante rapidez e bom desempenho para usar programas, jogar e navegar sem travar.",

                "PLACA DE VÍDEO SETUP NINJA": "A placa de vídeo cuida dos gráficos, deixando jogos e vídeos mais bonitos e rodando de forma suave.",

                "PLACA MÃE SETUP NINJA": "A placa-mãe é o componente central que conecta todos os dispositivos do computador. Conta com slots de expansão, portas de entrada e saída, e suporte para os principais periféricos necessários ao funcionamento do sistema.",

                "32GB": "O Kit de Memória 32GB DDR4 (2x16GB) em dual channel garante mais velocidade e fluidez para jogos e multitarefa. Ideal para quem busca desempenho consistente sem gargalos no dia a dia ou nas sessões de jogo."
            };

            const images = {
                "Ryzen 3": "ryzen-3.png",

                "Ryzen 5": "ryzen-5-box.png",

                "Ryzen 7": "ryzen-7-box.png",

                "i5": "i5-box.png",

                "i7": "i7-box.png",

                "HD Graphics": "intel-hd-graphics.png",

                "Vega": "radeon-vega-graphics-1.png",

                "RX 550": "rx-550.png",

                "RX 580": "rx-580.png",

                "RX 6600": "rx6600.png",

                "RX 7600": "rx-7600-csb8l.png",

                "GTX 1050 Ti": "gtx-1050-ti.png",

                "GT 610": "gt-730-610-generica.png",

                "GT 730": "gt-730-610-generica.png",

                "RTX 3050": "rtx-3050.png",

                "RTX 3060": "rtx-3060-generica.png",

                "RTX 5050": "rtx5050.png",

                "RTX 5060": "rtx-5060.png",

                "RTX 5060 Ti": "rtx-5060-ti-8gb-generica.png",

                "RTX 5070": "rtx-5070-generica-ouxeq.png",

                "8GB": "umaram.png",

                "16GB": "duasram.png",
                "32GB": "32gbduasmemorias-znouc.png",

                "AquarioBranco": "gb1797-transparente.png",

                "AquarioPreto": "gb1796-transparente.png",

                "SquareBranco": "squarebranco.png",

                "AquarioCurvoPreto": "gb1798.png",

                "AquarioCornerPreto": "cv700.png",

                "GB1787": "gb1787.png",

                "MidTowerPreto": "gb1749-transparente.png",

                "MidTowerBranco": "gb1793-transparente.png",

                "GabineteThermaltake": "gabinete-thermaltake-lspcl.png",

                "MegalonPreto": "megalon-preto-8zvye.jpg",

                "GABINETE SETUP NINJA": "gb1796-transparente.png",

                "A320": "a320.png",

                "A520": "a520-generica.png",

                "B450": "b450.png",

                "B550": "b550.png",

                "500W80+": "fonte-pfc-generica.png",

                "600W80+": "fonte600w.png",

                "650W80+": "fonte600w.png",

                "500W": "fonte-pfc-generica.png",

                "H61": "h61-h81-generica.png",

                "H81": "h61-h81-generica.png",

                "Water Cooler 120mm": "watercooler120mm.png",

                "PROCESSADOR SETUP NINJA": "cpu-default.png",

                "PLACA MÃE SETUP NINJA": "b450.png",

                "PLACA DE VÍDEO SETUP NINJA": "rx-580.png",

                "NightGroddPreto": "nightgroddpreto-fd00t.jpg",

                "MancerCV700b": "mancer-cv700b-nigka.jpg",

                "RTX 5070 Ti": "rtx-5070-ti-miepp.png",

                "MSIPanoM100R": "msipanom100r-ot2v6.jpg",

                "850W80+": "fonte-850w80-mz7ia.jpg",

                "Water Cooler 360mm": "watercooler-360mm-gdayu.jpg"
            }

            const labels = {
                "Aquario": "Gabinete " + selectedPc.name.split(" ")[0],
                "Square": "Gabinete " + selectedPc.name.split(" ")[0],
                "MidTower": "Gabinete " + selectedPc.name.split(" ")[0],
                "GB1787": "Gabinete " + selectedPc.name.split(" ")[0],
                "MegalonPreto": "Gabinete Clanm Megalon Night",
                "NightGroddPreto": "Gabinete Clanm Night Grodd",
                "MSIPanoM100R": "Gabinete MSI MAG PANO M100R PZ",
                "GabineteThermaltake": "View 380",
                "Ryzen": "Processador AMD " + selectedPc.cpu,
                "Intel": "Processador Intel Core " + selectedPc.cpu.split("Intel")[1],
                "HD Graphics": selectedPc.gpu,
                "Vega": selectedPc.gpu,
                "RTX": "Placa de Vídeo GeForce " + selectedPc.gpu,
                "GT": "Placa de Vídeo GeForce " + selectedPc.gpu,
                "RX": "Placa de Vídeo Radeon " + selectedPc.gpu,
                "GB": "Memória RAM " + selectedPc.ram,
                "A520": "Placa Mãe A520",
                "A320": "Placa Mãe A320",
                "B450": "Placa Mãe B450",
                "B550": "Placa Mãe B550",
                "H61": "Placa Mãe H61",
                "H81": "Placa Mãe H81",
                "500W80+": "Fonte 500W 80 Plus",
                "600W80+": "Fonte 600W 80 Plus",
                "650W80+": "Fonte 650W 80 Plus",
                "850W80+": "Fonte 850W 80 Plus",
                "500W": "Fonte 500W",
                "Water Cooler": selectedPc.waterCooler,
                "GABINETE SETUP NINJA": "Gabinete Setup Ninja",
                "PROCESSADOR SETUP NINJA": "Processador",
                "PLACA DE VÍDEO SETUP NINJA": "Placa de Vídeo",
                "PLACA MÃE SETUP NINJA": "Placa Mãe"
            }

            const descKeys = ["Curvo", "Corner", "Aquario", "Square", "HD Graphics", "MidTower", "Water Cooler", "Ryzen 3", "Ryzen 5", "Ryzen 7"]
            const labelKeys = [
                "Aquario", "MidTower", "Square", "Ryzen", "Intel", "HD Graphics", "Vega",
                "RTX", "GT", "RX", "GB1787", "GB", "Water Cooler",
                "PROCESSADOR SETUP NINJA", "PLACA DE VÍDEO SETUP NINJA",
                "PLACA MÃE SETUP NINJA", "GABINETE SETUP NINJA"
            ]
            const imageKeys = ["Ryzen 3", "Ryzen 5", "Ryzen 7", "i5", "i7", "HD Graphics", "Vega"]

            function getDesc(target) {
                const sufixKey = caractsHighlightEntries.find(([, value]) =>
                    value.regex.test(target)
                )?.[0]
                for (const key of descKeys) {
                    if (target.includes(key)) return `${descs[key]} ${descs[`${sufixKey}_SUFIX`] ?? ""}`
                }
                if (target.includes("Intel i5 3") || target.includes("Intel i5 4")) {
                    return `${descs["Intel i5 3-4gen"]} ${descs[`${sufixKey}_SUFIX`] ?? ""}`
                }
                if (target.includes("Intel i7 2600")) {
                    return `${descs["Intel i7 2600"]} ${descs[`${sufixKey}_SUFIX`] ?? ""}`
                }


                return descs[target] || "Descrição não disponível no momento.";
            }

            function getLabel(target) {
                for (const key of labelKeys) {
                    if (target.includes(key)) return labels[key]
                }
                return labels[target] || "Título não disponível no momento."
            }

            function getImage(target) {
                for (const key of imageKeys) {
                    if (target.includes(key)) return FILE_IMG_PREFIX + images[key];
                }
                return FILE_IMG_PREFIX + (images[target] || LOGO_SETUP_NINJA)

            }

            const mainDesc = {
                "B": `
<p>
Conheça o PC Gamer ${selectedPc.alias || selectedPc.name}, desenvolvido para quem deseja entrar no universo dos games sem abrir mão da qualidade. Equipado com um ${getLabel(selectedPc.cpu)} e ${selectedPc.ram} de memória RAM, ele garante a execução fluida de jogos leves e intermediários, além de oferecer um bom desempenho para multitarefas.
</p>

<p>
O SSD integrado assegura carregamentos ágeis e um sistema sempre pronto para o uso. Seu design moderno agrega estilo ao ambiente gamer, enquanto a refrigeração eficiente mantém o funcionamento em nível ideal durante longas sessões.
</p>

<p>
A ${getLabel(selectedPc.gpu)} presente neste modelo entrega gráficos consistentes para games casuais e competitivos, tornando o PC Gamer ${selectedPc.alias || selectedPc.name} a escolha ideal para quem busca custo-benefício e confiabilidade. Descubra abaixo todos os detalhes deste computador da Setup Ninja.
</p>
`,

                "A": `
<p>
Apresentamos o PC Gamer ${selectedPc.alias || selectedPc.name}, pensado para jogadores que buscam equilíbrio entre desempenho e valor. Com um ${getLabel(selectedPc.cpu)} aliado a ${selectedPc.ram} de memória RAM, este setup garante performance estável em jogos modernos e aplicações multitarefa sem dificuldades.
</p>

<p>
O SSD integrado assegura carregamentos ágeis e um sistema sempre pronto para o uso. Seu design moderno agrega estilo ao ambiente gamer, enquanto a refrigeração eficiente mantém o funcionamento em nível ideal durante longas sessões.
</p>

<p>
A ${getLabel(selectedPc.gpu)} fornece qualidade gráfica sólida, com excelente fluidez em resoluções Full HD. O PC Gamer ${selectedPc.alias || selectedPc.name} é perfeito para quem quer dar o próximo passo no mundo gamer, unindo potência e preço competitivo. Veja abaixo todas as especificações deste modelo Setup Ninja.
</p>
`,


                "S": `
    <p>
Apresentamos o PC Gamer ${selectedPc.alias || selectedPc.name}, equipado com um ${getLabel(selectedPc.cpu)} e ${selectedPc.ram} de memória RAM. Esta máquina gamer garante performance de alto nível para títulos pesados e aplicações demandantes. Além disso, sua ampla capacidade de memória RAM assegura multitarefa estável e ágil.
</p>

<p>
Com SSD atuando como unidade principal de armazenamento, proporciona inicializações super rápidas, permitindo entrar nas partidas sem esperas. Seu visual sólido e moderno adiciona estilo ao setup, enquanto o eficiente sistema de refrigeração mantém a temperatura controlada mesmo em longas maratonas de jogo.
</p>

<p>
Contando com uma ${getLabel(selectedPc.gpu)}, o PC Gamer ${selectedPc.alias || selectedPc.name} entrega gráficos impressionantes e alta fluidez, oferecendo uma experiência de gameplay totalmente envolvente e imersiva. Confira abaixo mais informações sobre este poderoso computador gamer da Setup Ninja:
</p>
    `
            }



            const caractsPcTitle = document.querySelector('.caracts-pc-title')
            caractsPcTitle.innerHTML = `CARACTERÍSTICAS DO PC GAMER ${selectedPc.alias || selectedPc.name}`

            const mainPcDescription = document.querySelector('.main-pc-description')
            mainPcDescription.innerHTML = mainDesc[selectedPc.tier]

            const caractsPc = document.querySelector('.caracts-pc');


            const firstRowContainers = document.createElement('div');
            firstRowContainers.classList.add('first-row-containers');

            const secondRowContainers = document.createElement('div');
            secondRowContainers.classList.add('second-row-containers');

            let highlightUid = 0;

            function bindExpandableA11y(triggerEl, descEl, label) {
                if (!triggerEl || !descEl) return;
                const descId = `sn-expand-desc-${++highlightUid}`;
                descEl.id = descId;
                descEl.setAttribute('aria-hidden', 'true');

                triggerEl.setAttribute('role', 'button');
                triggerEl.setAttribute('tabindex', '0');
                triggerEl.setAttribute('aria-expanded', 'false');
                triggerEl.setAttribute('aria-controls', descId);
                if (label) triggerEl.setAttribute('aria-label', label);

                const setExpanded = (expanded) => {
                    triggerEl.classList.toggle('is-hover', expanded);
                    triggerEl.setAttribute('aria-expanded', String(expanded));
                    descEl.setAttribute('aria-hidden', String(!expanded));
                };

                triggerEl.addEventListener('mouseenter', () => setExpanded(true));
                triggerEl.addEventListener('mouseleave', () => setExpanded(false));
                triggerEl.addEventListener('focus', () => setExpanded(true));
                triggerEl.addEventListener('blur', () => setExpanded(false));
                triggerEl.addEventListener('click', () => {
                    setExpanded(!triggerEl.classList.contains('is-hover'));
                });
                triggerEl.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpanded(!triggerEl.classList.contains('is-hover'));
                    } else if (e.key === 'Escape') {
                        setExpanded(false);
                    }
                });
            }

            function toggleAllHighlights() {
                const allHighlightContainers = document.querySelectorAll('.caract-highlight, .gt-without-stock')
                const allViewers = document.querySelectorAll('.caract-highlight-viewer')
                let highlightsAreVisible = true

                allHighlightContainers.forEach(container => {
                    if (container.style.opacity) {
                        container.style.removeProperty('opacity')
                        highlightsAreVisible = true
                    } else {
                        container.style.opacity = 0.1
                        highlightsAreVisible = false
                    }
                })

                allViewers.forEach(viewer => {
                    viewer.src = highlightsAreVisible ? VIEWER_OPEN_ICON : VIEWER_CLOSED_ICON
                    viewer.setAttribute('aria-pressed', String(!highlightsAreVisible))
                    viewer.setAttribute(
                        'aria-label',
                        highlightsAreVisible
                            ? 'Ocultar destaques sobre as imagens'
                            : 'Mostrar destaques sobre as imagens'
                    )
                    if (highlightsAreVisible) {
                        viewer.style.removeProperty('opacity')
                    } else {
                        viewer.style.opacity = 0.5
                    }
                })
            }

            function attachHighlight(caractImage, foundHighlight, viewerBg) {
                const caractHighlightContainer = document.createElement('div')
                caractHighlightContainer.classList.add('caract-highlight-container')

                const highlightContainer = document.createElement('div')
                highlightContainer.style.background = COLORS[foundHighlight[1].cor]
                highlightContainer.classList.add('caract-highlight')
                highlightContainer.innerHTML = `
        <div class="caract-highlight-header"> 
            <img loading="lazy" src="${FILE_IMG_PREFIX + foundHighlight[1].img}" alt="" aria-hidden="true" />
            <p class="caract-highlight-title">${foundHighlight[0]}</p>             
            </div>
            <div class="caract-highlight-desc hidden">
            <p>${foundHighlight[1].desc}</p>
            </div>
            `
                const descEl = highlightContainer.querySelector('.caract-highlight-desc')
                bindExpandableA11y(highlightContainer, descEl, `Saiba mais sobre ${foundHighlight[0]}`)
                caractHighlightContainer.appendChild(highlightContainer)

                const caractHighlightViewer = document.createElement('img')
                caractHighlightViewer.classList.add('caract-highlight-viewer')
                if (viewerBg) caractHighlightViewer.style.background = viewerBg
                caractHighlightViewer.src = VIEWER_OPEN_ICON
                caractHighlightViewer.alt = 'Alternar visibilidade dos destaques'
                caractHighlightViewer.setAttribute('role', 'button')
                caractHighlightViewer.setAttribute('tabindex', '0')
                caractHighlightViewer.setAttribute('aria-pressed', 'false')
                caractHighlightViewer.setAttribute('aria-label', 'Ocultar destaques sobre as imagens')
                caractHighlightViewer.addEventListener('click', toggleAllHighlights)
                caractHighlightViewer.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        toggleAllHighlights()
                    }
                })
                caractImage.appendChild(caractHighlightViewer)
                caractImage.appendChild(caractHighlightContainer)
            }

            [selectedPc.gpu, selectedPc.cpu].forEach((componente, idx) => {
                const componentLabel = getLabel(componente)
                const caractContainer = document.createElement('div');
                caractContainer.classList.add('caract-container');

                const caractImage = document.createElement('div');
                caractImage.classList.add('caract-image');
                caractImage.innerHTML = `
                <img class="caract-image-img" loading="lazy" src="${getImage(componente)}" alt="${componentLabel}" title="${componentLabel}"/>
                ${componente == "Ryzen 5 5600GT" && gtOutStock ? `
                    <div class="gt-without-stock">
                        <div class="gt-without-stock-header">
                            <div><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevrons-up preview-icon"><path d="m17 11-5-5-5 5"></path><path d="m17 18-5-5-5 5"></path></svg> <span>UPGRADE GRATUITO</span></div>
                            <span>Ryzen 7 5700G</span>
                        </div>
                        <div class="gt-without-stock-desc">
                            <p>Você compra este PC com um Ryzen 5 5600GT e recebe um upgrade para o Ryzen 7 5700G</p>
                        </div>
                    </div>
                ` : ""}
                ${idx === 0 && selectedPc.cpu == "Ryzen 5 5600GT" && gtOutStock ? `
                    <div class="gt-without-stock">
                        <div class="gt-without-stock-header">
                            <div><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevrons-up preview-icon"><path d="m17 11-5-5-5 5"></path><path d="m17 18-5-5-5 5"></path></svg> <span>UPGRADE GRATUITO</span></div>
                            <span>Vega 8</span>
                        </div>
                        <div class="gt-without-stock-desc">
                            <p>Com o upgrade para o Ryzen 7 5700G, você também recebe os gráficos integrados Radeon Vega 8</p>
                        </div>
                    </div>
                ` : ""}
                `;

                const gtWithoutStockEl = caractImage.querySelector('.gt-without-stock')
                if (gtWithoutStockEl) {
                    bindExpandableA11y(
                        gtWithoutStockEl,
                        gtWithoutStockEl.querySelector('.gt-without-stock-desc'),
                        'Detalhes do upgrade gratuito'
                    )
                }

                const foundHighlight = caractsHighlightEntries.find(([, value]) => value.regex.test(componente))

                if (foundHighlight) {
                    attachHighlight(caractImage, foundHighlight)
                }


                const caractText = document.createElement('div');
                caractText.classList.add('caract-text');


                if (idx === 0) {
                    caractText.style.background = COLORS.verde

                    if (selectedPc.gpu.includes("RX") || selectedPc.gpu.includes("Vega")) {
                        caractText.style.background = COLORS.laranja
                    }

                    if (selectedPc.gpu.includes("HD Graphics")) {
                        caractText.style.background = COLORS.ciano
                    }

                }

                if (idx === 1) {
                    caractText.style.background = COLORS.laranja
                    if (selectedPc.cpu.includes("Intel")) {
                        caractText.style.background = COLORS.ciano
                    }

                }

                const h2Title = document.createElement('h2');

                if (idx === 0 && selectedPc.cpu == "Ryzen 5 5600GT" && gtOutStock) {
                    h2Title.innerHTML = componentLabel === "Vega 8"
                        ? `<span class="upgrade-destaque">Vega 8</span>`
                        : `<span class="ris">${componentLabel}</span> <span class="upgrade-destaque">Vega 8</span>`;
                } else if (componente == "Ryzen 5 5600GT" && gtOutStock) {
                    h2Title.innerHTML = `AMD <span class="ris">Ryzen 5 5600GT</span> <span class="upgrade-destaque">Ryzen 7 5700G</span>`;
                } else {
                    h2Title.textContent = componentLabel;
                }

                const pDesc = document.createElement('p');
                if (idx === 0 && selectedPc.cpu == "Ryzen 5 5600GT" && gtOutStock) {
                    pDesc.textContent = `Com o upgrade para o Ryzen 7 5700G, você recebe os gráficos Radeon Vega 8, com 8 núcleos gráficos e frequência de até 2000 MHz, oferecendo mais desempenho que a Vega 7 em jogos como Valorant, CS2 e GTA V, além de suporte ao AMD FSR em títulos compatíveis.`;
                } else if (componente == "Ryzen 5 5600GT" && gtOutStock) {
                    pDesc.textContent = `Você compra este PC com Ryzen 5 5600GT e recebe um upgrade gratuito para o Ryzen 7 5700G, com 8 núcleos e 16 threads para ainda mais desempenho em jogos e multitarefas.`;
                } else {
                    pDesc.textContent = getDesc(componente);
                }


                caractText.appendChild(h2Title);
                caractText.appendChild(pDesc);


                caractContainer.appendChild(caractImage);
                caractContainer.appendChild(caractText);

                firstRowContainers.appendChild(caractContainer);

            });

            const secondRowFragment = document.createDocumentFragment();

            const componentes = [
                selectedPc.ram,
                selectedPc.gabinete,
                selectedPc.mobo,
                selectedPc.fonte
            ]

            if (selectedPc.waterCooler) {
                componentes.push(selectedPc.waterCooler)
            }

            componentes.forEach((componente) => {
                const componentLabel = getLabel(componente)
                const caractContainer = document.createElement('div');
                caractContainer.classList.add('caract-container');

                const caractImage = document.createElement('div');
                caractImage.classList.add('caract-image');
                caractImage.innerHTML = `
                    <img class="caract-image-img" loading="lazy" src=${getImage(componente)} alt="${componentLabel}" title="${componentLabel}" />
                `;

                const foundHighlight = caractsHighlightEntries.find(([, value]) => value.regex.test(componente))

                if (foundHighlight) {
                    attachHighlight(caractImage, foundHighlight, COLORS.cinza)
                }

                const caractText = document.createElement('div');
                caractText.classList.add('caract-text');

                const h2Title = document.createElement('h2');
                h2Title.textContent = componentLabel;

                const pDesc = document.createElement('p');
                pDesc.textContent = getDesc(componente);


                caractText.appendChild(h2Title);
                caractText.appendChild(pDesc);


                caractContainer.appendChild(caractImage);
                caractContainer.appendChild(caractText);

                secondRowFragment.appendChild(caractContainer);
            });
            secondRowContainers.appendChild(secondRowFragment);

            caractsPc.appendChild(firstRowContainers);
            caractsPc.appendChild(secondRowContainers);

            const secondRowItems = secondRowContainers.querySelectorAll('.caract-container');
            if (secondRowItems.length === 5) {
                secondRowItems[4].classList.add("centered")
            }

            const allHighlightContainers = document.querySelectorAll('.caract-highlight-container')

            setTimeout(() => {
                const selectedHighlightContainer =
                    allHighlightContainers[Math.floor(Math.random() * allHighlightContainers?.length)]
                selectedHighlightContainer?.classList?.add('scalePulse')
                setTimeout(() => selectedHighlightContainer?.classList?.remove('scalePulse'), 5_000)
            }, 10_000)

            if (selectedPc.fps) {
                const fpsContainer = document.createElement('section')
                fpsContainer.classList.add('fpsContainer')
                fpsContainer.setAttribute('aria-labelledby', 'confira-desempenho')

                const gamesFps = {
                    "Shadow III": {
                        "gta5": 60,
                        "warzone": 60,
                        "euro truck 2": 60,
                        "red dead 2": 30,
                        "free fire": 80,
                        "minecraft": 100,
                        "fortnite": 70,
                        "valorant": 150,
                        "cs2": 80
                    },
                    "Blade III": {
                        "gta5": 60,
                        "warzone": 60,
                        "euro truck 2": 60,
                        "red dead 2": 30,
                        "free fire": 80,
                        "minecraft": 100,
                        "fortnite": 70,
                        "valorant": 150,
                        "cs2": 80
                    },
                    "Blade IV": {
                        "gta5": 70,
                        "warzone": 50,
                        "euro truck 2": 60,
                        "red dead 2": 30,
                        "free fire": 80,
                        "minecraft": 100,
                        "fortnite": 90,
                        "valorant": 120,
                        "cs2": 90
                    },
                    "Blade V": {
                        "gta5": 70,
                        "warzone": 50,
                        "euro truck 2": 100,
                        "red dead 2": 60,
                        "free fire": 80,
                        "minecraft": 100,
                        "fortnite": 90,
                        "valorant": 150,
                        "cs2": 90
                    },
                    "Kratos IV": {
                        "gta5": 100,
                        "warzone": 80,
                        "spiderman 2": 60,
                        "red dead 2": 70,
                        "cyberpunk 2077": 80,
                        "bf2042": 80,
                        "fortnite": 200,
                        "valorant": 320,
                        "cs2": 240
                    },
                    "Kratos II": {
                        "gta5": 70,
                        "warzone": 60,
                        "euro truck 2": 60,
                        "red dead 2": 30,
                        "free fire": 80,
                        "minecraft": 100,
                        "fortnite": 100,
                        "valorant": 150,
                        "cs2": 100
                    },
                    "Kratos III": {
                        "gta5": 90,
                        "warzone": 70,
                        "euro truck 2": 70,
                        "red dead 2": 60,
                        "free fire": 120,
                        "minecraft": 300,
                        "fortnite": 150,
                        "valorant": 200,
                        "cs2": 100
                    },
                    "Kratos I": {
                        "gta5": 90,
                        "warzone": 70,
                        "euro truck 2": 70,
                        "red dead 2": 60,
                        "free fire": 120,
                        "minecraft": 300,
                        "fortnite": 150,
                        "valorant": 200,
                        "cs2": 100
                    },
                    "Kratos V": {
                        "gta5": 90,
                        "warzone": 90,
                        "euro truck 2": 120,
                        "red dead 2": 90,
                        "free fire": 200,
                        "minecraft": 1000,
                        "fortnite": 220,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Kratos VI": {
                        "gta5": 100,
                        "warzone": 100,
                        "euro truck 2": 120,
                        "red dead 2": 100,
                        "free fire": 200,
                        "minecraft": 1000,
                        "fortnite": 250,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Kratos VII": {

                    },
                    "Kratos VIII": {
                        "gta5": 120,
                        "warzone": 100,
                        "spiderman 2": 60,
                        "red dead 2": 100,
                        "cyberpunk 2077": 200,
                        "bf2042": 1000,
                        "fortnite": 250,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Kratos IX": {
                        "gta5": 120,
                        "warzone": 100,
                        "spiderman 2": 60,
                        "red dead 2": 80,
                        "cyberpunk 2077": 90,
                        "bf2042": 90,
                        "fortnite": 150,
                        "valorant": 350,
                        "cs2": 250
                    },
                    "Sten III": {
                        "gta5": 90,
                        "warzone": 70,
                        "euro truck 2": 70,
                        "red dead 2": 60,
                        "free fire": 120,
                        "minecraft": 300,
                        "fortnite": 150,
                        "valorant": 200,
                        "cs2": 100
                    },
                    "Sten IV": {
                        "gta5": 100,
                        "warzone": 80,
                        "spiderman 2": 60,
                        "red dead 2": 70,
                        "cyberpunk 2077": 80,
                        "bf2042": 80,
                        "fortnite": 200,
                        "valorant": 320,
                        "cs2": 240
                    },
                    "Sten V": {
                        "gta5": 90,
                        "warzone": 90,
                        "euro truck 2": 120,
                        "red dead 2": 90,
                        "free fire": 200,
                        "minecraft": 1000,
                        "fortnite": 220,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Aric V": {
                        "gta5": 90,
                        "warzone": 90,
                        "euro truck 2": 120,
                        "red dead 2": 90,
                        "free fire": 200,
                        "minecraft": 1000,
                        "fortnite": 220,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Aric VI": {
                        "bf6": 80,
                        "warzone": 150,
                        "spiderman 2": 100,
                        "red dead 2": 90,
                        "gta5": 100,
                        "cyberpunk 2077": 100,
                        "fortnite": 220,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Aric VII": {
                        "bf6": 100,
                        "warzone": 150,
                        "spiderman 2": 100,
                        "red dead 2": 90,
                        "gta5": 100,
                        "cyberpunk 2077": 100,
                        "fortnite": 220,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Ivar": {
                        "gta5": 60,
                        "roblox": 60,
                        "euro truck 2": 100,
                        "lol": 120,
                        "free fire": 90,
                        "minecraft": 120,
                        "fortnite": 60,
                        "valorant": 120,
                        "cs2": 60
                    },
                    "Olav": {
                        "gta5": 60,
                        "overwatch 2": 60,
                        "euro truck 2": 100,
                        "roblox": 60,
                        "free fire": 60,
                        "minecraft": 120,
                        "fortnite": 60,
                        "valorant": 120,
                        "cs2": 60
                    },
                    "Magnus": {
                        "gta5": 60,
                        "roblox": 60,
                        "euro truck 2": 100,
                        "lol": 120,
                        "free fire": 90,
                        "minecraft": 120,
                        "fortnite": 60,
                        "valorant": 120,
                        "cs2": 60
                    },
                    "Erik": {
                        "gta5": 60,
                        "roblox": 60,
                        "euro truck 2": 100,
                        "lol": 120,
                        "free fire": 90,
                        "minecraft": 120,
                        "fortnite": 60,
                        "valorant": 120,
                        "cs2": 60
                    },
                    "Ragnar III": {
                        "gta5": 90,
                        "warzone": 70,
                        "euro truck 2": 70,
                        "red dead 2": 60,
                        "free fire": 120,
                        "minecraft": 300,
                        "fortnite": 150,
                        "valorant": 200,
                        "cs2": 100
                    },
                    "Ragnar IV": {
                        "gta5": 100,
                        "warzone": 80,
                        "spiderman 2": 60,
                        "red dead 2": 70,
                        "cyberpunk 2077": 80,
                        "bf2042": 80,
                        "fortnite": 200,
                        "valorant": 320,
                        "cs2": 240
                    },
                    "Ragnar V": {
                        "gta5": 90,
                        "warzone": 90,
                        "euro truck 2": 120,
                        "red dead 2": 90,
                        "free fire": 200,
                        "minecraft": 1000,
                        "fortnite": 220,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Thor V": {
                        "gta5": 90,
                        "warzone": 90,
                        "euro truck 2": 120,
                        "red dead 2": 90,
                        "free fire": 200,
                        "minecraft": 1000,
                        "fortnite": 220,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Thor VI": {
                        "bf6": 80,
                        "warzone": 150,
                        "spiderman 2": 100,
                        "red dead 2": 90,
                        "gta5": 100,
                        "cyberpunk 2077": 100,
                        "fortnite": 220,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Thor VII": {
                        "bf6": 100,
                        "warzone": 150,
                        "spiderman 2": 100,
                        "red dead 2": 90,
                        "gta5": 100,
                        "cyberpunk 2077": 100,
                        "fortnite": 220,
                        "valorant": 300,
                        "cs2": 200
                    },
                    "Loki I": {
                        "gta5": 80,
                        "warzone": 70,
                        "hogwarts legacy": 60,
                        "red dead 2": 70,
                        "cyberpunk 2077": 60,
                        "bf2042": 70,
                        "fortnite": 120,
                        "valorant": 300,
                        "cs2": 150
                    },
                    "Loki II": {
                        "gta5": 80,
                        "warzone": 120,
                        "hogwarts legacy": 60,
                        "red dead 2": 70,
                        "cyberpunk 2077": 70,
                        "bf2042": 80,
                        "fortnite": 120,
                        "valorant": 300,
                        "cs2": 240
                    },
                    "Loki III": {
                        "gta5": 100,
                        "warzone": 120,
                        "hogwarts legacy": 60,
                        "red dead 2": 60,
                        "cyberpunk 2077": 80,
                        "bf2042": 100,
                        "fortnite": 120,
                        "valorant": 300,
                        "cs2": 240
                    },
                    "Loki IV": {
                        "gta5": 90,
                        "warzone": 120,
                        "hogwarts legacy": 80,
                        "red dead 2": 60,
                        "cyberpunk 2077": 70,
                        "bf2042": 100,
                        "fortnite": 80,
                        "valorant": 300,
                        "cs2": 350
                    },
                    "Loki V": {
                        "gta5": 120,
                        "warzone": 180,
                        "hogwarts legacy": 90,
                        "red dead 2": 70,
                        "cyberpunk 2077": 80,
                        "bf2042": 80,
                        "fortnite": 100,
                        "valorant": 400,
                        "cs2": 200
                    },
                    "Magneto": {
                        "gta5": 60,
                        "roblox": 60,
                        "euro truck 2": 100,
                        "lol": 120,
                        "free fire": 90,
                        "minecraft": 120,
                        "fortnite": 60,
                        "valorant": 120,
                        "cs2": 60
                    },
                    "Thanos": {
                        "gta5": 60,
                        "overwatch 2": 60,
                        "euro truck 2": 100,
                        "roblox": 60,
                        "free fire": 60,
                        "minecraft": 120,
                        "fortnite": 60,
                        "valorant": 120,
                        "cs2": 60
                    },
                    "Lexus": {
                        "gta5": 60,
                        "roblox": 60,
                        "euro truck 2": 100,
                        "lol": 120,
                        "free fire": 90,
                        "minecraft": 120,
                        "fortnite": 60,
                        "valorant": 120,
                        "cs2": 60
                    },
                    "Box": {
                        "gta5": 60,
                        "roblox": 60,
                        "euro truck 2": 60,
                        "lol": 90,
                        "free fire": 60,
                        "minecraft": 180,
                        "fortnite": 60,
                        "valorant": 60,
                        "overwatch 2": 60
                    },
                    "Odim": {
                        "gta5": 60,
                        "roblox": 60,
                        "euro truck 2": 60,
                        "lol": 90,
                        "free fire": 60,
                        "minecraft": 180,
                        "fortnite": 60,
                        "valorant": 60,
                        "overwatch 2": 60
                    },
                    "GB1749": {
                        "gta5": 60,
                        "roblox": 60,
                        "euro truck 2": 60,
                        "lol": 90,
                        "free fire": 60,
                        "minecraft": 180,
                        "fortnite": 60,
                        "valorant": 60,
                        "overwatch 2": 60
                    },
                    "Trigger": {
                        "gta5": 60,
                        "overwatch 2": 60,
                        "euro truck 2": 100,
                        "roblox": 60,
                        "free fire": 60,
                        "minecraft": 120,
                        "fortnite": 60,
                        "valorant": 120,
                        "cs2": 60
                    },
                    "Fritz": {
                        "gta5": 60,
                        "overwatch 2": 60,
                        "euro truck 2": 100,
                        "roblox": 60,
                        "free fire": 60,
                        "minecraft": 120,
                        "fortnite": 60,
                        "valorant": 120,
                        "cs2": 60
                    },
                    "Freya I": {
                        "gta5": 180,
                        "warzone": 170,
                        "spiderman 2": 120,
                        "red dead 2": 90,
                        "bf6": 120,
                        "cyberpunk 2077": 100,
                        "fortnite": 400,
                        "valorant": 500,
                        "cs2": 250
                    },
                    "Pegasus I": {
                        "gta5": 90,
                        "warzone": 60,
                        "spiderman 2": 60,
                        "red dead 2": 70,
                        "bf2042": 70,
                        "cyberpunk 2077": 70,
                        "fortnite": 100,
                        "valorant": 550,
                        "cs2": 150
                    },
                    "Pegasus II": {
                        "gta5": 180,
                        "warzone": 170,
                        "spiderman 2": 120,
                        "red dead 2": 90,
                        "bf6": 120,
                        "cyberpunk 2077": 100,
                        "fortnite": 400,
                        "valorant": 500,
                        "cs2": 250
                    },
                    "Square": {
                        "gta5": 90,
                        "warzone": 120,
                        "hogwarts legacy": 80,
                        "red dead 2": 60,
                        "cyberpunk 2077": 70,
                        "bf2042": 100,
                        "fortnite": 80,
                        "valorant": 300,
                        "cs2": 350
                    },
                    "Kirk III": {
                        "gta5": 70,
                        "warzone": 100,
                        "hogwarts legacy": 60,
                        "red dead 2": 60,
                        "cyberpunk 2077": 40,
                        "bf6": 70,
                        "fortnite": 180,
                        "valorant": 250,
                        "cs2": 150
                    },
                    "Sfinx": {
                        "gta5": 80,
                        "warzone": 80,
                        "hogwarts legacy": 90,
                        "red dead 2": 80,
                        "cyberpunk 2077": 80,
                        "bf6": 70,
                        "fortnite": 200,
                        "valorant": 240,
                        "cs2": 180
                    },
                    "Stream": {
                        "gta5": 80,
                        "warzone": 80,
                        "hogwarts legacy": 90,
                        "red dead 2": 80,
                        "cyberpunk 2077": 80,
                        "bf6": 70,
                        "fortnite": 200,
                        "valorant": 240,
                        "cs2": 180
                    },
                    "Upper": {
                        "gta5": 80,
                        "warzone": 80,
                        "hogwarts legacy": 90,
                        "red dead 2": 80,
                        "cyberpunk 2077": 80,
                        "bf6": 70,
                        "fortnite": 200,
                        "valorant": 240,
                        "cs2": 180
                    },
                    "VeroX": {
                        "gta5": 80,
                        "warzone": 80,
                        "hogwarts legacy": 90,
                        "red dead 2": 80,
                        "cyberpunk 2077": 80,
                        "bf6": 70,
                        "fortnite": 200,
                        "valorant": 240,
                        "cs2": 180
                    },
                    "PC Agent Computer Powered By Asus, RTX 5070 Ti 16GB, AMD Ryzen 5700X, 32GB DDR4, SSD Nvme 1TB": {
                        "pubg": 180,
                        "warzone": 125,
                        "hogwarts legacy": 150,
                        "red dead 2": 100,
                        "cyberpunk 2077": 80,
                        "arcraiders": 150,
                        "fortnite": 300,
                        "valorant": 520,
                        "cs2": 270
                    },
                    "PC Agent Computer Powered By Asus, RTX 5060 Ti 16GB, AMD Ryzen 5700X, 32GB DDR4, SSD Nvme 1TB": {
                        "gta5": 135,
                        "pubg": 190,
                        "hogwarts legacy": 110,
                        "red dead 2": 100,
                        "cyberpunk 2077": 100,
                        "bf6": 130,
                        "fortnite": 210,
                        "valorant": 450,
                        "cs2": 360
                    },

                    // POR SKU -- RTX 5070
                    "17543218718PR": {
                        "gta5": 90,
                        "warzone": 150,
                        "hogwarts legacy": 120,
                        "red dead 2": 100,
                        "cyberpunk 2077": 100,
                        "bf6": 200,
                        "fortnite": 190,
                        "valorant": 500,
                        "cs2": 450
                    },
                    "17643218718PR": {
                        "gta5": 90,
                        "warzone": 150,
                        "hogwarts legacy": 130,
                        "red dead 2": 100,
                        "cyberpunk 2077": 100,
                        "bf6": 200,
                        "fortnite": 190,
                        "valorant": 500,
                        "cs2": 450
                    },
                    "17541618718PR": {
                        "gta5": 90,
                        "warzone": 150,
                        "hogwarts legacy": 120,
                        "red dead 2": 100,
                        "cyberpunk 2077": 100,
                        "bf6": 200,
                        "fortnite": 190,
                        "valorant": 500,
                        "cs2": 450
                    },
                    "17641618718PR": {
                        "gta5": 90,
                        "warzone": 150,
                        "hogwarts legacy": 120,
                        "red dead 2": 100,
                        "cyberpunk 2077": 100,
                        "bf6": 200,
                        "fortnite": 190,
                        "valorant": 500,
                        "cs2": 450
                    },
                    // t1 -- RTX 5060 Ti
                    "17543214718PR": {
                        "gta5": 90,
                        "warzone": 120,
                        "hogwarts legacy": 90,
                        "red dead 2": 100,
                        "cyberpunk 2077": 120,
                        "bf6": 120,
                        "fortnite": 280,
                        "valorant": 500,
                        "cs2": 290
                    },
                    "17643214718PR": {
                        "gta5": 90,
                        "warzone": 120,
                        "hogwarts legacy": 90,
                        "red dead 2": 100,
                        "cyberpunk 2077": 120,
                        "bf6": 100,
                        "fortnite": 280,
                        "valorant": 500,
                        "cs2": 290
                    },
                    "17641614718PR": {
                        "gta5": 90,
                        "warzone": 120,
                        "hogwarts legacy": 90,
                        "red dead 2": 100,
                        "cyberpunk 2077": 120,
                        "bf6": 120,
                        "fortnite": 280,
                        "valorant": 500,
                        "cs2": 290
                    },
                    "17541614718PR": {
                        "gta5": 90,
                        "warzone": 120,
                        "hogwarts legacy": 90,
                        "red dead 2": 100,
                        "cyberpunk 2077": 120,
                        "bf6": 120,
                        "fortnite": 280,
                        "valorant": 500,
                        "cs2": 290
                    },
                    // t2 -- RTX 5060
                    "17643213718PR": {
                        "gta5": 90,
                        "warzone": 90,
                        "hogwarts legacy": 50,
                        "red dead 2": 80,
                        "cyberpunk 2077": 80,
                        "bf6": 120,
                        "fortnite": 220,
                        "valorant": 450,
                        "cs2": 300
                    },
                    "17543213718PR": {
                        "gta5": 90,
                        "warzone": 90,
                        "hogwarts legacy": 50,
                        "red dead 2": 80,
                        "cyberpunk 2077": 80,
                        "bf6": 120,
                        "fortnite": 240,
                        "valorant": 450,
                        "cs2": 300
                    },
                    "17541613718PR": {
                        "gta5": 90,
                        "warzone": 90,
                        "hogwarts legacy": 70,
                        "red dead 2": 80,
                        "cyberpunk 2077": 80,
                        "bf6": 120,
                        "fortnite": 220,
                        "valorant": 450,
                        "cs2": 300
                    },
                    "17641613718PR": {
                        "gta5": 90,
                        "warzone": 90,
                        "hogwarts legacy": 70,
                        "red dead 2": 80,
                        "cyberpunk 2077": 80,
                        "bf6": 120,
                        "fortnite": 220,
                        "valorant": 450,
                        "cs2": 300
                    },
                }

                const gamesLabels = {
                    "gta5": "Grand Theft Auto 5",
                    "overwatch 2": "Overwatch 2",
                    "euro truck 2": "Euro Truck Simulator 2",
                    "roblox": "Roblox",
                    "free fire": "Free Fire",
                    "minecraft": "Minecraft",
                    "fortnite": "Fortnite",
                    "valorant": "Valorant",
                    "cs2": "Counter Strike: 2",
                    "hogwarts legacy": "Hogwarts Legacy",
                    "red dead 2": "Red Dead Redemption 2",
                    "bf2042": "Battlefield 2042",
                    "bf6": "Battlefield 6: Redsec",
                    "cyberpunk 2077": "Cyberpunk 2077",
                    "warzone": "Warzone",
                    "spiderman 2": "Spiderman 2",
                    "lol": "League of Legends",
                }

                const gamesImgs = {
                    "gta5": "gtavlogo.png",
                    "overwatch 2": "overwatch2logo-1.png",
                    "euro truck 2": "eurotruck2logo-1.png",
                    "roblox": "robloxlogo-1.png",
                    "free fire": "freefirelogo-1.png",
                    "minecraft": "minecraftlogo-1.png",
                    "fortnite": "fortnitelogo-1.png",
                    "valorant": "valorantlogo-1.png",
                    "cs2": "cs2logo-1.png",
                    "hogwarts legacy": "hogwartslogo-1.png",
                    "red dead 2": "reddead2logo.png",
                    "bf2042": "bf2042logo-1.png",
                    "bf6": "battlefield6logo.png",
                    "cyberpunk 2077": "cyberpunk2077logo-1.png",
                    "warzone": "warzonelogo.png",
                    "spiderman 2": "spiderman2logo.png",
                    "lol": "lollogo-1.png",
                    "pubg": "logo-pubg-y9jem.png",
                    "arcraiders": "logo-arc-raiders-boe0v.png"
                }


                const selectedFpsDataObj = gamesFps[selectedPc.name]
                const fpsCap = 240
                const fpsTableHtml = Object.entries(selectedFpsDataObj).map(([game, fps]) => {
                    const normalized = Math.min(fps, fpsCap) / fpsCap
                    const barPercent = Math.min(100, Math.max(25, Math.round(Math.pow(normalized, 0.45) * 100)))
                    const gameTitle = gamesLabels[game] || game
                    return `
    <tr title="${gameTitle}">
        <td class="fps-game-cell">
            <div class="fps-game-wrap">
                <div class="fps-game-logo">
                    <img loading="lazy" class="game-img" src="${FILE_IMG_PREFIX + gamesImgs[game]}" alt="" aria-hidden="true" />
                </div>
                <span class="fps-game-name">${gameTitle}</span>
            </div>
        </td>

        <td class="fps-value">
            <div class="fps-value-top">
                <span class="fps-value-hint">Estimativa</span>
                <span class="fps-value-badge"><strong>${fps}+</strong> FPS</span>
            </div>
            <div class="bar-container" aria-hidden="true">
                <div class="bar-fill" style="width: ${barPercent}%;"></div>
            </div>
        </td>
    </tr>
    `
                }).join("")

                const ytbVideoId = selectedPc.fps[0]
                const isFileProtocol = window.location.protocol === "file:"
                const ytbOriginParam = !isFileProtocol && window.location.origin
                    ? `&origin=${encodeURIComponent(window.location.origin)}`
                    : ""
                const ytbEmbedUrl = `${YTB_EMBED_PREFIX + ytbVideoId + YTB_EMBED_SUFIX + ytbOriginParam}`
                const ytbWatchUrl = `https://www.youtube.com/watch?v=${ytbVideoId}`

                fpsContainer.innerHTML = `
<div class="sn-section-divider sn-section-divider--thin" aria-hidden="true">
    <svg viewBox="0 0 1600 40" preserveAspectRatio="none">
        <path class="sn-section-divider__line sn-section-divider__line--thin-soft" d="M0 20H740L770 8H830L860 20H1600"/>
        <path class="sn-section-divider__line sn-section-divider__line--thin-main" d="M680 20H740L770 8H830L860 20H920"/>
    </svg>
</div>

<h2 id="confira-desempenho">CONFIRA O DESEMPENHO DESSE PC NOS <span>SEUS JOGOS FAVORITOS!</span></h2>

<div class="main-section">

    <div class="table-column">

    <table class="fps-table" aria-label="Estimativa de desempenho em FPS por jogo">
        <thead>
        <tr>
            <th scope="col">Jogo</th>
            <th scope="col">Desempenho</th>
        </tr>
        </thead>

        <tbody>
        ${fpsTableHtml}
        </tbody>

    </table>

    </div>

    <div class="youtube-column">
        <div class="youtube-container">
            ${isFileProtocol ? `
                <div class="youtube-fallback">
                    <img class="youtube-fallback-thumb" src="https://i.ytimg.com/vi/${ytbVideoId}/hqdefault.jpg" alt="Preview do vídeo no YouTube" />
                    <div class="youtube-fallback-content">
                        <a class="youtube-fallback-btn" href="${ytbWatchUrl}" target="_blank" rel="noopener noreferrer" aria-label="Assistir vídeo de desempenho no YouTube (abre em nova aba)">
                            Assistir no YouTube &#8599;
                        </a>
                        <p class="youtube-fallback-note">O embed do YouTube exige HTTP/HTTPS (Erro 153 em <code>file://</code>). Abra via servidor local (ex.: Live Server) para testar o player embutido.</p>
                    </div>
                </div>
            ` : `
                <iframe
                    id="dynamic-desc-ytb-player"
                    src="${ytbEmbedUrl}"
                    title="Vídeo de desempenho do ${selectedPc.alias || selectedPc.name} no YouTube"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                    loading="lazy">
                </iframe>
            `}
        </div>
    </div>
    
    </div>
    <p id="fps-obs">*Os valores de FPS são estimativas e podem variar conforme configurações gráficas do jogo,
        sistema,
        otimizações de software e atualizações dos jogos. O vídeo apresentado não tem filiação alguma com a Setup Ninja e é meramente um exemplo do desempenho do computador.</p>
                `
                const iframe = fpsContainer.querySelector('#dynamic-desc-ytb-player')

                function onYouTubeIframeAPIReady() {
                    // 2. Passa a referência direta do elemento (meuIframe) em vez de uma string de ID
                    player = new YT.Player(iframe, {
                        events: {
                            'onStateChange': onPlayerStateChange
                        }
                    });
                }

                function onPlayerStateChange(event) {
                    if (event.data === YT.PlayerState.PLAYING) {
                        forceFullscreen(event.target.getIframe());
                    }
                }

                function forceFullscreen(element) {
                    if (element.requestFullscreen) {
                        element.requestFullscreen();
                    } else if (element.webkitRequestFullscreen) {
                        element.webkitRequestFullscreen();
                    } else if (element.mozRequestFullScreen) {
                        element.mozRequestFullScreen();
                    }
                }

                caractsPc.appendChild(fpsContainer)
            }

            const obsDivider = document.createElement('div');
            obsDivider.className = 'sn-section-divider sn-section-divider--minimal';
            obsDivider.setAttribute('aria-hidden', 'true');
            obsDivider.innerHTML = `
    <svg viewBox="0 0 1600 24" preserveAspectRatio="none">
        <path class="sn-section-divider__line sn-section-divider__line--thin-soft" d="M0 14H1240L1264 5H1600"/>
        <path class="sn-section-divider__line sn-section-divider__line--thin-main" d="M1240 14L1264 5H1420"/>
    </svg>
`;
            caractsPc.appendChild(obsDivider);

            const observationsContainer = document.createElement('section');
            observationsContainer.classList.add('observations')
            observationsContainer.setAttribute('aria-label', 'Garantia e observações')
            observationsContainer.innerHTML = `
        <p>Oferecemos 12 meses de garantia: 3 meses diretamente conosco e 9 meses de garantia com a fabricante do(s) componente(s).</p>

        <p>Não perca a oportunidade de experimentar jogos em um novo nível de desempenho e qualidade visual. Compre agora na Setup Ninja e leve para casa um produto de alta qualidade! Na Setup Ninja, oferecemos as marcas e
            modelos mais renomados do mercado, garantindo excelência em cada escolha. Caso tenha qualquer dúvida, <a
            href="${linkWhatsaapp}" aria-label="Entrar em contato pelo WhatsApp da Setup Ninja">clique aqui</a> para entrar em contato.
        </p>

        <p class="illustrative-image-txt">Obs.: As imagens utilizadas no anúncio são apenas ilustrativas.</p>
        `
            caractsPc.appendChild(observationsContainer)

            finished = true;
            observer.disconnect();
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });
});