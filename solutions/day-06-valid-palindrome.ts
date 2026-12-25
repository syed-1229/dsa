/**
 * Day 6 — Valid Palindrome
 * Approach (Syed's words): Put one pointer at each end, skip anything
 * that isn't a letter or number, and compare in lowercase while moving inward.
 * Time: O(n)  Space: O(1)
 */
export function isPalindrome(s: string): boolean {
  let left = 0;
  let right = s.length - 1;
  const isAlnum = (c: string) => /[a-z0-9]/i.test(c);
  while (left < right) {
    while (left < right && !isAlnum(s[left])) left++;
    while (left < right && !isAlnum(s[right])) right--;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++; right--;
  }
  return true;
}
