/**
 * Day 14 — Binary Search
 * Approach (Syed's words): Set left = 0 and right = nums.length - 1.
 * While left <= right, set mid = Math.floor((left + right) / 2).
 * If nums[mid] === target, return mid. If it's smaller, set
 * left = mid + 1; otherwise set right = mid - 1.
 * If the loop ends, return -1.
 * Time: O(log n)  Space: O(1)
 */
export function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}
