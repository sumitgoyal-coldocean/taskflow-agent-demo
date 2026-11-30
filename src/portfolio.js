/**
 * Portfolio maths for the holdings page.
 *
 * A holding is { symbol, name, sector, quantity, avgCost, price }:
 * avgCost is what was paid per share, price is today's price per share.
 */

/** What the holding is worth today. */
export function holdingValue(holding) {
  return holding.quantity * holding.price;
}

/** What was paid for the holding in total. */
export function holdingCost(holding) {
  return holding.quantity * holding.avgCost;
}

/** Total value of every holding today. */
export function totalValue(holdings) {
  return holdings.reduce((sum, holding) => sum + holdingValue(holding), 0);
}

/** Total amount invested across every holding. */
export function totalCost(holdings) {
  return holdings.reduce((sum, holding) => sum + holdingCost(holding), 0);
}

/**
 * Gain or loss as a percentage of what was invested.
 * Bought for 100, now worth 125 → 25.
 */
export function gainPercent(cost, value) {
  if (cost === 0) return 0;
  return ((value - cost) / value) * 100;
}

/** Holdings sorted by a column, largest first for numbers, A→Z for text. */
export function sortHoldings(holdings, key) {
  return [...holdings].sort((a, b) => {
    const left = key === "value" ? holdingValue(a) : a[key];
    const right = key === "value" ? holdingValue(b) : b[key];
    if (typeof left === "string") return left.localeCompare(right);
    return right - left;
  });
}
