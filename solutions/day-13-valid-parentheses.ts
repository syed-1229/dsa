/**
 * Day 13 — Valid Parentheses
 * Approach (Syed's words): Push each opening bracket onto a stack,
 * and check every closing bracket against the top.
 * Time: O(n)  Space: O(n)
 */
export function isValid(s: string): boolean {
  const stack: string[] = [];
  const match: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else if (stack.pop() !== match[ch]) {
      return false;
    }
  }

  return stack.length === 0;
}
