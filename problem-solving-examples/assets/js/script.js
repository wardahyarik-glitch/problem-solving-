// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseString(str){
    let reversed = "";
    for(let i = str.length-1 ; i>=0 ; i--){
        reversed += str[i];
    }
    return reversed;
}

console.log(reverseString("javascript")); //calling the function
console.log(reverseString("Warda Yarik")); //calling the function


console.log("================================");

















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function isPalindrome(str){
    str = str.toLowerCase();
    let reversed = "";
    for(let i = str.length-1 ; i>=0 ; i--){
        reversed += str[i];
    }
    return (reversed === str) ? true : false;
}
console.log(isPalindrome("madam")); //calling the function
console.log(isPalindrome("madAm")); //calling the function
console.log(isPalindrome("hello")); //calling the function



console.log("================================");













// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function MaximumNumber(arr){
    let max = arr[0];
    for(let i =1 ; i<arr.length ; i++){
        if(max<arr[i]){
            max = arr[i];
        }
    }
    return max;
}
console.log(MaximumNumber([1, 5, 3, 9, 2])); //calling the function
console.log(MaximumNumber([-8,-5, -3, -9, -2])); //calling the function


console.log("================================");














// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
function factorial (num){
    if (num < 0  || num % 1 !== 0) {
        return "Invalid Number";   
    }
    let fact =1;
    for(let i = 1 ; i <= num ; i++){
        fact *= i;
    }
    return fact;
}
console.log(factorial(5)); //calling the function
console.log(factorial(-3)); //calling the function
console.log(factorial(5.5)); //calling the function

console.log("================================");

















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function isPrime(num){
    if(num <= 1 || num % 1 !== 0){
        return false;
    }
    for(let i =2 ; i< num ; i++){
        if(num % i === 0){
            return false;
        }
    }
    return true;
}
console.log(isPrime(7)); //calling the function
console.log(isPrime(10)); //calling the function

console.log("================================");












// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
    let uniqueArr = [];

    for (let i = 0; i < arr.length; i++) {
        let isDuplicate = false;
        for (let j = 0; j < uniqueArr.length; j++) {
            if (arr[i] === uniqueArr[j]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            uniqueArr[uniqueArr.length] = arr[i];
        }
    }
    return uniqueArr;
}


console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); //calling the function
console.log(removeDuplicates(["apple", "banana", "apple", "orange"])); //calling the function

console.log("================================");
















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function findMissingNumber(arr){
    let sum = 0;
    for(let i = 1 ; i <= 100 ; i++){
        sum +=i;
    }
    let arrSum = 0 ;
    for(let j = 0 ; j < arr.length ; j++){
        arrSum += arr[j];
    }
    return sum - arrSum;
}
console.log(findMissingNumber([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100])); //calling the function

console.log(findMissingNumber([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100])); //calling the function

console.log("================================");













// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

function capitalizeFirstLetter(str){
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (i === 0 || str[ i - 1 ] === " " ){
            result += str[i].toUpperCase();
        } else {
            result += str[i];
        }

    }

    return result;
}
console.log(capitalizeFirstLetter("hello world from javascript")); //calling the function
console.log(capitalizeFirstLetter("warda hasan yarik")); //calling the function

console.log("================================");















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function isAnagram(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }

    let used = [];

    for (let i = 0; i < str2.length; i++) {
        used[i] = false;
    }

    for (let i = 0; i < str1.length; i++) {
        let found = false;

        for (let j = 0; j < str2.length; j++) {
            if (str1[i] === str2[j] && used[j] === false) {
                used[j] = true;
                found = true;
                break;
            }
        }

        if (found === false) {
            return false;
        }
    }

    return true;
}
console.log(isAnagram("listen", "silent")); //calling the function
console.log(isAnagram("hello", "world")); //calling the function

console.log("================================");












// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]


function chunkArray(arr, size) {
    let result = [];

    for (let i = 0; i < arr.length; i += size) {
        let chunk = [];

        for (let j = i; j < i + size && j < arr.length; j++) {
            chunk[chunk.length] = arr[j];
        }

        result[result.length] = chunk;
    }

    return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3)); //calling the function

console.log("================================");
















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]


function pairSum(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [arr[i], arr[j]];
            }
        }
    }
    return [];
}
console.log(pairSum([10, 5, 2, 7, 8, 3], 10)); // calling the function
console.log(pairSum([2, 7, 11, 15], 9)); // calling the function



console.log("================================");














// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotateLeft(arr, n) {
    let result = [];

    n = n % arr.length;

    for (let i = n; i < arr.length; i++) {
        result[result.length] = arr[i];
    }

    for (let i = 0; i < n; i++) {
        result[result.length] = arr[i];
    }

    return result;
}

console.log(rotateLeft([1, 2, 3, 4, 5], 2));//caling the function
console.log(rotateLeft([1, 2, 3, 4, 5], 3));//calling the function

console.log("================================");
















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function intersection(arr1, arr2) {
    let result = [];

    for (let i = 0; i < arr1.length; i++) {
        let found = false;

        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true;
            }
        }

        let exists = false;

        for (let k = 0; k < result.length; k++) {
            if (result[k] === arr1[i]) {
                exists = true;
            }
        }

        if (found && !exists) {
            result[result.length] = arr1[i];
        }
    }

    return result;
}


console.log(intersection([1, 2, 3, 4], [3, 4, 5, 6])); // calling the function
console.log(intersection([1, 2, 3], [2, 3, 4])); // calling the function

console.log("================================");



// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

function charFrequency(str) {
    let result = {};

    for (let i = 0; i < str.length; i++) {
        let char = str[i];

        if (result[char] === undefined) {
            result[char] = 1;
        } else {
            result[char]++;
        }
    }

    return result;
}

console.log(charFrequency("hello")); //calling the function
console.log(charFrequency("javascript")); //calling the function


console.log("================================");


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]


function flattenArray(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            let nested = flattenArray(arr[i]);

            for (let j = 0; j < nested.length; j++) {
                result[result.length] = nested[j];
            }
        } else {
            result[result.length] = arr[i];
        }
    }

    return result;
}

console.log(flattenArray([1, [2, 3], [4, [5, 6]]])); //calling the function
console.log(flattenArray([1, [2, [3, 4]], 5])); //calling the function


console.log("================================");


// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"


function longestWord(str) {
    let words = str.split(" ");
    let longest = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    return longest;
}

console.log(longestWord("The quick brown fox jumped over the lazy dog"));// calling the function
console.log(longestWord("I love JavaScript programming"));// calling the function


console.log("================================");

// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequent(arr) {
    let most = arr[0];
    let maxCount = 0;

    for (let i = 0; i < arr.length; i++) {
        let count = 0;

        for (let j = 0; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                count++;
            }
        }

        if (count > maxCount) {
            maxCount = count;
            most = arr[i];
        }
    }

    return most;
}


console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2])); // calling the function
console.log(mostFrequent(['a', 'b', 'c', 'a', 'b', 'a'])); // calling the function
console.log(mostFrequent([true,false,true,true,false])); // calling the function

console.log("================================");

// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortByAge(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j].age > arr[j + 1].age) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;
}

console.log(sortByAge([      // calling the function
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
]));

console.log(sortByAge([     // calling the function
    { name: "Ali", age: 20 },
    { name: "Sara", age: 10 },
    { name: "Omar", age: 50 }
]));


console.log("================================");

// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)


function firstNonRepeating(str) {
    for (let i = 0; i < str.length; i++) {
        let count = 0;

        for (let j = 0; j < str.length; j++) {
            if (str[i] === str[j]) {
                count++;
            }
        }

        if (count === 1) {
            return str[i];
        }
    }

    return null;
}

console.log(firstNonRepeating("swiss")); // calling the function
console.log(firstNonRepeating("aabbcc")); // calling the function

console.log("================================");

// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDifference(arr1, arr2) {
    let result = [];

    for (let i = 0; i < arr1.length; i++) {
        let found = false;

        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true;
            }
        }

        if (!found) {
            result[result.length] = arr1[i];
        }
    }

    for (let i = 0; i < arr2.length; i++) {
        let found = false;

        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                found = true;
            }
        }

        if (!found) {
            result[result.length] = arr2[i];
        }
    }

    return result;
}

console.log(symmetricDifference([1, 2, 3], [3, 4, 5]));// calling the function
console.log(symmetricDifference(['a', 'b', 'c'], ['b', 'c', 'd']));// calling the function


console.log("================================");