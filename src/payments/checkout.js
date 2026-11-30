/**
 * Order checkout. Money moves here: changes need a human review.
 *
 * Brokerage is 0.1% of the order value, with a minimum of ₹20.
 * GST of 18% applies to the brokerage only.
 */

export const BROKERAGE_RATE = 0.001;
export const MIN_BROKERAGE = 20;
export const GST_RATE = 0.18;

export function brokerage(orderValue) {
  return Math.max(orderValue * BROKERAGE_RATE, MIN_BROKERAGE);
}

/** What the customer pays for buying `quantity` shares at `price`. */
export function checkoutTotal(quantity, price) {
  const orderValue = quantity * price;
  const fee = brokerage(orderValue);
  const gst = orderValue * GST_RATE;
  return orderValue + fee + gst;
}
