class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
       if (s.length != t.length) {
        return false;
       }
       const counts:number[] = new Array(26).fill(0);
        const base = 'a'.charCodeAt(0);
       for (let i=0; i< s.length; i++){
        counts[s.charCodeAt(i) - base]++
        counts[t.charCodeAt(i) - base]--
       }
        return counts.every((count) => count === 0)
       
    }
}
