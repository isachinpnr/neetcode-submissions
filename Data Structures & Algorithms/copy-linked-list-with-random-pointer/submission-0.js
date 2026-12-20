// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    /**
 * Definition for a Node.
 * function Node(val, next, random) {
 *     this.val = val;
 *     this.next = next;
 *     this.random = random;
 * }
 */

/**
 * @param {Node} head
 * @return {Node}
 */
    copyRandomList = function(head) {
    if (!head) return null;

    // PASS 1: Create a copy of every node, store original → copy mapping
    let map = new Map();
    let cur = head;

    while (cur !== null) {
        map.set(cur, new Node(cur.val));
        cur = cur.next;
    }

    // PASS 2: Wire up next and random pointers on the copies
    cur = head;
    while (cur !== null) {
        let copy = map.get(cur);

        copy.next   = cur.next   ? map.get(cur.next)   : null;
        copy.random = cur.random ? map.get(cur.random) : null;

        cur = cur.next;
    }

    // Return the copy of the original head
    return map.get(head);
    }
}
