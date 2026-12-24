/**
 * Day 5 — Product of Array Except Self
 * Approach (Syed's words): Make two passes: one collects the product of
 * everything to the left, the other multiplies in everything to the right.
 * 1. result array, left = 1; left-to-right result[i] = left, left *= nums[i].
 * 2. right = 1; right-to-left result[i] *= right, right *= nums[i].
 * Time: O(n)  Space: O(1) extra (excluding output)
 */
export function productExceptSelf(nums: number[]): number[] {
  const result: number[] = new Array(nums.length);
  let left = 1;
  for (let i = 0; i < nums.length; i++) {
    result[i] = left;
    left *= nums[i];
  }
  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= right;
    right *= nums[i];
  }
  return result;
}
