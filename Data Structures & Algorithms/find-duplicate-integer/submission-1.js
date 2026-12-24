class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
       let map = new Map();
       for(let num of nums){
        map.set(num , (map.get(num) || 0) + 1);
       }
       let result = [];
       for(let [key , count] of map){
        if(count > 1){
            return key;
        }
       }
       return -1;
    }
}
