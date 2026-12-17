class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isSubsequence(s: string, t: string): boolean {
        if (s.length > t.length){
            return false;
        }
        // two pointers, 
        // step through both s and t
        // if s[i] === t[i], progress i for s
        // always progress t
        let i = 0;
        let j = 0;
        while (i< s.length, j < t.length){
            if (s.charAt(i) === t.charAt(j)){
                i++
            }
            j++
        }   
        return s.length === i;      
    }
}
