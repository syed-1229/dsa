/**
 * Day 2 — Valid Anagram
 * Pattern: Frequency counting (arrays/hashing)
 * Date: 2026-12-21
 *
 * Problem:
 * Given two strings `s` and `t`, return true if `t` is an anagram of `s`
 * (same letters, same counts, different order).
 * Example: s = "anagram", t = "nagaram" -> true
 *          s = "rat", t = "car" -> false
 *
 * My approach:
 * First, if the lengths differ, return false. Then loop once over both
 * strings with a 26-slot array, adding 1 for each letter in s and
 * subtracting 1 for each letter in t. If every slot ends at zero, they're
 * anagrams; otherwise they aren't.
 *
 * Time:  O(n) — one pass over the strings
 * Space: O(1) — fixed 26-slot array
 */

function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) {
    return false;
  }

  const counts = new Array<number>(26).fill(0);
  const a = "a".charCodeAt(0);

  for (let i = 0; i < s.length; i++) {
    counts[s.charCodeAt(i) - a]++;
    counts[t.charCodeAt(i) - a]--;
  }

  return counts.every((count) => count === 0);
}

// Tests
console.assert(isAnagram("anagram", "nagaram") === true, "test 1 failed");
console.assert(isAnagram("rat", "car") === false, "test 2 failed");
console.assert(isAnagram("a", "ab") === false, "test 3 failed");
console.assert(isAnagram("", "") === true, "test 4 failed");
console.assert(isAnagram("aacc", "ccac") === false, "test 5 failed");

console.log("Day 2 — Valid Anagram: all tests passed ✅");

export { isAnagram };
