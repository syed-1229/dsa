/**
 * Day 11 — Longest Substring Without Repeating Characters
 * Approach (Syed's words): Slide a window across the string, and when
 * a character repeats, jump the left edge past its previous position.
 * The "at or after left" check matters: in "abba", the final a was
 * last seen outside the window, so left shouldn't move backwards.
 * Time: O(n)  Space: O(min(n, alphabet))
 */
export function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const prev = lastSeen.get(s[right]);
    if (prev !== undefined && prev >= left) {
      left = prev + 1;
    }
    lastSeen.set(s[right], right);
    best = Math.max(best, right - left + 1);
  }

  return best;
}
