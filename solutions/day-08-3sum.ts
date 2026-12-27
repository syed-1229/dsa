/**
 * Day 8 — 3Sum
 * Approach (Syed's words): Sort the array, fix one number, then use two
 * pointers to find the pair that brings the sum to zero. Skip a repeated
 * fixed number, and stop once it is positive. If the sum is below zero,
 * left++; if above, right--. On a zero sum, save the triplet, move both
 * pointers, and keep advancing left while it repeats the previous value.
 * Time: O(n^2)  Space: O(1) extra (excluding output; sort may use O(log n))
 */
export function threeSum(nums: number[]): number[][] {
  const result: number[][] = [];
  nums.sort((a, b) => a - b);

  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum < 0) {
        left++;
      } else if (sum > 0) {
        right--;
      } else {
        result.push([nums[i], nums[left], nums[right]]);
        left++;
        right--;
        while (left < right && nums[left] === nums[left - 1]) left++;
      }
    }
  }

  return result;
}
