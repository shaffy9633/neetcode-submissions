class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let duplicates = [];
        let seen = [];
        for (let i = 0; i < nums.length; i++) {
          if (seen.includes(nums[i])){
            duplicates.push(nums[i]);
          } else {
            seen.push(nums[i]);
          }
        }
        console.log(duplicates);
        return duplicates.length > 0;
    }
}
