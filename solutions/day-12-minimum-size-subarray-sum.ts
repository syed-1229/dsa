/**
 * Day 12 — Minimum Size Subarray Sum
 * Approach (Syed's words): Grow a window to the right, and whenever
 * its sum reaches the target, shrink it from the left.
 * Time: O(n)  Space: O(1)
 */
export function minSubArrayLen(target: number, nums: number[]): number {
  let left = 0;
  let sum = 0;
  let best = Infinity;

  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left];
      left++;
    }
  }

  return best === Infinity ? 0 : best;
}
