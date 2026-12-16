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
        if(!head || !head.next) return;

        let current = head;
        let arr = [];
        while(current !== null){
            arr.push(current);
            current = current.next;
        }
        let newList = [];
        let left = 0;
        let right = arr.length - 1;
        while(left <= right){
            newList.push(arr[left]);
            if(left !== right){
                newList.push(arr[right]);
            }
            left++;
            right--;
        }
        for(let i = 0; i < newList.length - 1; i++){
            newList[i].next = newList[i + 1];
        }
        newList[newList.length - 1].next = null;
    }
}













