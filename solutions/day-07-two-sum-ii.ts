/**
 * Day 7 — Two Sum II (Input Array Is Sorted)
 * Approach (Syed's words): Start with pointers at both ends and move one
 * based on the sum. If the sum is too small, left++ — that number can't
 * reach the target even with the largest one left. If the sum is too big,
 * right-- for the same reason. Equal means return 1-based positions.
 * Time: O(n)  Space: O(1)
 */
export function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left++;
    else right--;
  }
  return [];
}
