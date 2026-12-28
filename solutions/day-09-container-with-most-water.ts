/**
 * Day 9 — Container With Most Water
 * Approach (Syed's words): Start with the widest container, then keep
 * moving the pointer at the shorter line inward. Moving the shorter
 * side is safe because any narrower container using that line can't
 * hold more: the width shrinks and the height is still capped by it.
 * Time: O(n)  Space: O(1)
 */
export function maxArea(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    best = Math.max(best, area);

    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return best;
}
