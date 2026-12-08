// function getConcatenation(nums) {
//   let arr = new Array(nums.length * 2);
//   let i = 0;

//   while (i < arr.length) {
//     for (let j = 0; j < nums.length; j++) {
//         arr[i] = nums[j]
//         i++
//     }
//     for(let k=0;k<nums.length;k++){
//         arr[i]=nums[k]
//         i++
//     }
//   }
//   return arr
// }

// let res = getConcatenation([1, 4, 1, 2]);
// console.log(res);


    // function getConcatenation(nums) {
    // let ans = [];
    //         for(let i=0;i<2;i++){
    //                 ans = ans.concat(nums);
    //         }
    //         return ans;
    // }

    // let res = getConcatenation([1, 4, 1, 2]);
    // console.log(res);

// function  hasDuplicate(nums){
// for(let i=0;i<nums.length;i++){
//     for(j=i;j<nums.length;j++){
//         if(nums[i]==nums[j]){
//             return true
//         }
//     }
// }

// return false
// }

// let res = hasDuplicate([1, 2, 3, 3])
// console.log(res);



// function  hasDuplicate(nums){
//  return new Set(nums).size !== nums.length;
// }
// let res = hasDuplicate([1, 2, 3, 3])
// console.log(res);


// function  isAnagram(s, t){
// let s_sorted =  s.split("").sort().join("")
// let t_sorted = t.split("").sort().join("")
// if(s_sorted!==t_sorted){
//     return false 
// }else{
//     return true
// }
// }

// let res = isAnagram("racecar","carrace")
// console.log(res);

// function  twoSum(nums, target){
// for(let i=0;i<nums.length;i++){
//     for(let j=i+1;j<nums.length;j++){
//        if(nums[i]+nums[j]==target){
//         return [i,j]
//        } 
//     }
// }
// }
// let res = twoSum([3,4,5,6],7)
// console.log(res);



// function  twoSum(nums, target){
// let map = new Map()
// for(let i=0;i<nums.length;i++){
//     let min  = target - nums[i]
//     if(map.has(min)){
//         return [map.get(min),i]
//     }
//     map.set(nums[i],i)
// }
// return []
// }
// let res = twoSum([3,4,5,6],7)
// console.log(res);

// function longestCommonPrefix(strs){
// let prefix = strs[0]
// for(let i=1;i<strs.length;i++){
//     while(!strs[i].startsWith(prefix)){
//         prefix = prefix.slice(0,-1)
//         if(prefix==""){
//             return ""
//         }
//     }
// }
// return prefix
// }

// let res = longestCommonPrefix(["bat","bag","bank","band"])
// console.log(res);

// function removeElement(nums, val){
// let i=0,j=0
// while(i<nums.length){
//     if(nums[i]!==val){
//         let temp = nums[i]
//         nums[i]=nums[j]
//         nums[j]=temp
//         j++
//     }
//     i++
// }
// return j
// }

// let res = removeElement([3,2,2,3],3)
// console.log(res);


// function majorityElement(nums){
// let ans = nums[0]
// let count =1
// for(let i=1;i<nums.length;i++){
//     if(count==0){
//         ans = nums[i]
//         count=1
//     }else if(nums[i]===ans){
//         count++
//     }else{
//         count--
//     }
// }
// return ans 
// }

// let res = majorityElement([5,5,1,1,1,5,5])
// console.log(res);


// function groupAnagrams(strs){
// let map = new Map()
// for(char of strs){
//     const sorted = char.split("").sort().join("")
//     if(!map.has(sorted)){
//         map.set(sorted,[])
//     }
//     map.get(sorted).push(char)
// }
//    return  Array.from(map.values())

// }
// let res = groupAnagrams(["act","pots","tops","cat","stop","hat"])
// console.log(res);


// function   reverseString(s){
// i=0;j=s.length-1
// while(i<j){
//     let temp = s[i]
//     s[i] = s[j]
//     s[j]=temp
//     i++
//     j--
// }
// return s
// }

// let res = reverseString(["n","e","e","t"])
// console.log(res);

// function sortColors(nums){
// let i=0,k=0,j=nums.length-1

// while(k<=j){
//     if(nums[k]===0){
//         let temp = nums[k]
//         nums[k] = nums[i]
//         nums[i]=temp
//         i++
//         k++
//     }
//     else if(nums[k]==2){
//         let temp = nums[k]
//         nums[k]= nums[j]
//         nums[j]=temp
//         j--
//     }else{
//         k++
//     }
// }

// return nums
// }
// let res = sortColors([1,0,1,2])
// console.log(res);

function removeDuplicates(nums){
let k=0
for(let i=0;i<nums.length;i++){
    if(nums[i]!=nums[i+1]){
        nums[k]=nums[i]
        k++
    }
}
return nums.slice(0,k)
}

let res = removeDuplicates([2,10,10,30,30,30])
console.log(res);
