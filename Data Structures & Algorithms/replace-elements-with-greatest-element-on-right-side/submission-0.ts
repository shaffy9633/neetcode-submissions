class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr: number[]): number[] {
        let maxFromRight = -1;
        for (let i=arr.length - 1; i>=0; i--){
            const temp = arr[i];
            //for [2,4,5,3,1,2]
            //length = 6
            //index 5 -> 0
            // i = 5, temp = -1 ,mfr= max(2,-1), arr = [2,4,5,3,1,-1]
            // i = 4, temp = 1, mfr=max(1,2), arr = [2,4,5,3,2,-1]
            // i = 3, temp = 3, mfr=max(3,2) , arr = [2,4,5,2,2,-1]
            // i = 2, temp = 5, mfr =max(5,3) , arr = [2,4,3,2,2,-1]
            // i = 1, temp = 4, mfr = max(4,5), arr = [2,5,3,2,2,-1]
            // i = 0, temp = 2, mfr = max(2,5), arr = [5,5,3,2,2,-1]
            arr[i] = maxFromRight; 
            maxFromRight = Math.max(maxFromRight, temp);
        }
        return arr;
    }
}
