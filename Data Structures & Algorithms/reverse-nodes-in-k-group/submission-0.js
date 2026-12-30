/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} k
     * @return {ListNode}
     */
    reverseKGroup(head, k) {
        if (!head || k <= 1) return head;

        let dummy = new ListNode(0);
        dummy.next = head;
        let groupPrev = dummy;

        while (true) {
            let kth = groupPrev;
            for (let i = 0; i < k; i++) {
                kth = kth.next;
                if (kth === null) return dummy.next;
            }
            let groupNext = kth.next;

            let prev = groupNext;
            let current = groupPrev.next;
            while (current !== groupNext) {
                let next = current.next;
                current.next = prev;
                prev = current;
                current = next;
            }
            let groupStart = groupPrev.next;
            groupPrev.next = kth;
            groupPrev = groupStart;
        }
        return dummy.next;
    }
}
