/**
 * Day 1 — Two Sum
 * Pattern: Hash map
 * Date: 2026-12-20
 *
 * Problem:
 * Given an array `nums` and a `target`, return the indices of the two
 * numbers that add up to target.
 * Example: nums = [2, 7, 11, 15], target = 9 -> [0, 1]
 *
 * My approach:
 * Walk through the array once, keeping a map of value -> index for every
 * number seen so far. For each number, compute complement = target - num.
 * If the complement is already in the map, you've found the pair.
 * Otherwise, store the current number and move on.
 *
 * Time:  O(n) — one pass, O(1) map lookups
 * Space: O(n) — the map holds up to n entries
 */

function twoSum(nums: number[], target: number): [number, number] {
  const seen = new Map<number, number>(); // value -> index

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    const complementIndex = seen.get(complement);

    if (complementIndex !== undefined) {
      return [complementIndex, i];
    }

    seen.set(nums[i], i);
  }

  throw new Error("No two-sum solution exists for the given input");
}

// Tests
console.assert(
  JSON.stringify(twoSum([2, 7, 11, 15], 9)) === JSON.stringify([0, 1]),
  "test 1 failed",
);
console.assert(
  JSON.stringify(twoSum([3, 2, 4], 6)) === JSON.stringify([1, 2]),
  "test 2 failed",
);
console.assert(
  JSON.stringify(twoSum([3, 3], 6)) === JSON.stringify([0, 1]),
  "test 3 failed",
);

console.log("Day 1 — Two Sum: all tests passed ✅");

export { twoSum };
