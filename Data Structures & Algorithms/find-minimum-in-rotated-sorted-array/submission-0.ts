class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let minNumber = nums[0]
        let l = 0
        let r = nums.length - 1

        while(l <= r) {
            if(nums[l] < nums[r]) {
                minNumber = Math.min(minNumber, nums[l])
                break
            }
            const mid = Math.floor((l + r) / 2)
            minNumber = Math.min(minNumber, nums[mid])
            if(nums[mid] >= nums[l]) {
               l = mid + 1   
            } else {
                r = mid - 1
            
            }
        }
        return minNumber
    }
}
