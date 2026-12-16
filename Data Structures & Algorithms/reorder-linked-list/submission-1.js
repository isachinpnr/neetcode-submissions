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
     * @return {void}
     */
    reorderList(head) {
        // edges case;
        if (!head || !head.next) return;

      let slow = head;
      let fast = head;
      
      while(fast !== null && fast.next !== null){
        slow = slow.next;
        fast = fast.next.next;
      }
      let prev = null;
      let current = slow;
      let next = null;

      while(current !== null){
        next = current.next;
        current.next = prev;
        prev = current;
        current = next;
      }
      let left = head;
      let right = prev;

      while(right.next){
        let temp1 = left.next;
        let temp2 = right.next;
        left.next = right;
        right.next = temp1;
        left = temp1;
        right = temp2;
      }
    }
}
