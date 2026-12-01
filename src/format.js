/** Display helpers shared by the holdings page. */

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

/** An amount in rupees, e.g. 1234567.5 → "₹12,34,567.50". */
export function formatINR(amount) {
  return inr.format(amount);
}

/** A percentage with a sign, e.g. 25 → "+25.00%", -3.2 → "-3.20%". */
export function formatPercent(value) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}
