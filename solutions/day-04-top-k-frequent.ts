/**
 * Day 4 — Top K Frequent Elements
 * Approach (Syed's words): Count with a hash map, then use bucket sort,
 * where the bucket index is the frequency.
 * 1. Count each number in a Map<number, number>.
 * 2. Create nums.length + 1 empty buckets, put each number in buckets[count].
 * 3. Walk buckets highest to lowest, collecting numbers until you have k.
 * Time: O(n)  Space: O(n)
 */
export function topKFrequent(nums: number[], k: number): number[] {
  const count = new Map<number, number>();
  for (const n of nums) count.set(n, (count.get(n) ?? 0) + 1);

  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, freq] of count) buckets[freq].push(num);

  const result: number[] = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    for (const num of buckets[i]) {
      result.push(num);
      if (result.length === k) break;
    }
  }
  return result;
}
