/**
 * Day 10 — Best Time to Buy and Sell Stock
 * Approach (Syed's words): Walk through the prices once, remembering
 * the lowest price so far. For each price, update the minimum, then
 * check the profit from selling today. If prices only fall, the
 * answer stays 0.
 * Time: O(n)  Space: O(1)
 */
export function maxProfit(prices: number[]): number {
  let minPrice = Infinity;
  let best = 0;

  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    best = Math.max(best, price - minPrice);
  }

  return best;
}
