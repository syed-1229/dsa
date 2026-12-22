/**
 * Day 3 — Group Anagrams
 * Pattern: Arrays / Hashing
 *
 * Problem:
 * Given an array of strings, group the anagrams together.
 * Return the groups in any order.
 *
 * Example:
 * Input:  ["eat", "tea", "tan", "ate", "nat", "bat"]
 * Output: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
 *
 * My approach:
 * Sort each word's letters and use that as the key. Anagrams sort to
 * the same string: "eat", "tea" and "ate" all become "aet".
 * 1. Create an empty hash map from key to list of words.
 * 2. For each word, sort its letters to get the key.
 * 3. Add the original word to that key's list, creating the list if it's new.
 * 4. Return all the map's values.
 *
 * Time:  O(n * k log k) — n words, each of length k to sort
 * Space: O(n * k) — storing all words in the map
 */
function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const word of strs) {
    const key = word.split("").sort().join("");
    const list = groups.get(key);
    if (list) {
      list.push(word);
    } else {
      groups.set(key, [word]);
    }
  }

  return [...groups.values()];
}

// Tests
console.assert(
  JSON.stringify(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])) ===
    JSON.stringify([["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]),
  "example"
);
console.assert(JSON.stringify(groupAnagrams([""])) === JSON.stringify([[""]]), "empty string");
console.assert(JSON.stringify(groupAnagrams(["a"])) === JSON.stringify([["a"]]), "single");
console.assert(
  JSON.stringify(groupAnagrams(["abc", "bca", "xyz"])) ===
    JSON.stringify([["abc", "bca"], ["xyz"]]),
  "mixed"
);
console.log("All tests passed");
