/**
 * Day 15 — Reverse Linked List
 * Approach (Syed's words): Set prev = null and current = head.
 * While current isn't null, save next = current.next.
 * Set current.next = prev, then move forward with prev = current
 * and current = next.
 * Return prev, which is the new head.
 * Time: O(n)  Space: O(1)
 */
export class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let current = head;

  while (current !== null) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}
