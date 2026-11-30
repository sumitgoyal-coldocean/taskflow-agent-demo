/** Renders the holdings page. Runs in the browser. */
import { HOLDINGS } from "./data.js";
import { holdingCost, holdingValue, totalCost, totalValue, gainPercent, sortHoldings } from "./portfolio.js";
import { formatINR, formatPercent } from "./format.js";

let sortKey = "value";

function render() {
  const rows = sortHoldings(HOLDINGS, sortKey)
    .map((holding) => {
      const gain = gainPercent(holdingCost(holding), holdingValue(holding));
      return `<tr>
        <td><strong>${holding.symbol}</strong><br><small>${holding.name}</small></td>
        <td>${holding.sector}</td>
        <td class="num">${holding.quantity}</td>
        <td class="num">${formatINR(holding.price)}</td>
        <td class="num">${formatINR(holdingValue(holding))}</td>
        <td class="num ${gain >= 0 ? "up" : "down"}">${formatPercent(gain)}</td>
      </tr>`;
    })
    .join("");

  document.querySelector("#holdings tbody").innerHTML = rows;

  const invested = totalCost(HOLDINGS);
  const current = totalValue(HOLDINGS);
  document.querySelector("#total-invested").textContent = formatINR(invested);
  document.querySelector("#total-value").textContent = formatINR(current);
  document.querySelector("#total-gain").textContent = formatPercent(gainPercent(invested, current));
}

document.querySelector("#sort").addEventListener("change", (event) => {
  sortKey = event.target.value;
  render();
});

render();
