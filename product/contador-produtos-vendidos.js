(async () => {
    const { productId: rawProductId, stockQuantity } = document.currentScript?.dataset ?? {};
    const productId = rawProductId?.trim();
    if (!productId) return;

    const stock = Number(stockQuantity);
    const hasStock = Number.isSafeInteger(stock) && stock > 0;
    const isLowStock = hasStock && stock <= 5;

    if (document.readyState === "loading") {
        await new Promise((resolve) => {
            document.addEventListener("DOMContentLoaded", resolve, { once: true });
        });
    }

    const productInfo = document.querySelector(".product-info-content");
    if (!productInfo || productInfo.querySelector(".product-sales-counter")) return;

    const API_URL = "https://historicopreco.setupninjainfo.com.br";

    try {
        const response = await fetch(`${API_URL}/historico-vendas/${encodeURIComponent(productId)}`);
        if (response.status === 404) return;
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const quantity = data?.qtd;
        if (!Number.isSafeInteger(quantity) || quantity < 1) return;
        if (productInfo.querySelector(".product-sales-counter")) return;

        const bar = document.createElement("div");
        bar.className = "product-sales-counter";
        bar.style.cssText = `
            box-sizing: border-box;
            width: 100%;
            margin: 0;
            padding: 10px 12px 12px;
            border: 1px solid #3d3d3d;
            border-radius: 6px;
            background: #222;
            box-shadow: none;
            color: #fff;
            font-size: 14px;
            line-height: 1.4;
        `;

        if (isLowStock) {
            const label = document.createElement("strong");
            label.textContent = "Quase acabando";
            label.style.cssText = "display: block; margin-bottom: 8px; color: #ff7658;";
            bar.append(label);
        }

        if (hasStock) {
            const total = quantity + stock;
            const track = document.createElement("div");
            track.setAttribute("role", "progressbar");
            track.setAttribute("aria-label", "Progresso de vendas");
            track.setAttribute("aria-valuemin", "0");
            track.setAttribute("aria-valuemax", String(total));
            track.setAttribute("aria-valuenow", String(quantity));
            track.style.cssText = `
                width: 100%;
                height: 9px;
                margin-bottom: 8px;
                overflow: hidden;
                border-radius: 5px;
                background: #444;
                box-shadow: none;
            `;

            const fill = document.createElement("div");
            fill.style.cssText = `
                width: ${quantity / total * 100}%;
                height: 100%;
                background: #fd7710;
                box-shadow: none;
            `;
            track.append(fill);
            bar.append(track);
        }

        const totals = document.createElement("div");
        totals.style.cssText = "display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; font-size: 13px;";

        const sold = document.createElement("span");
        const soldCount = document.createElement("strong");
        soldCount.textContent = quantity.toLocaleString("pt-BR");
        sold.append(soldCount, quantity === 1 ? " vendido" : " vendidos");
        totals.append(sold);

        if (hasStock) {
            const remaining = document.createElement("span");
            const remainingCount = document.createElement("strong");
            remainingCount.textContent = stock.toLocaleString("pt-BR");
            remaining.append(stock === 1 ? "Resta " : "Restam ", remainingCount);
            totals.append(remaining);
        }

        bar.append(totals);

        const title = productInfo.querySelector("h1");
        if (title) {
            title.after(bar);
        } else {
            productInfo.prepend(bar);
        }
    } catch (error) {
        console.warn("Não foi possível consultar o histórico de vendas.", error);
    }
})();
