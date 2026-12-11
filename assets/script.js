// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.


function reverseString(str) {
    let result = '';
    for (let i = str.length - 1 ; i >= 0 ; i--){
        result += str[i];
    }
    return result;
}
/* to test the function, you can uncomment the following lines */
// let reversedStr = prompt("Enter a string to reverse:");
// console.log(reverseString(reversedStr));

// Example:
// Input: "javascript"
// Output: "tpircsavaj"



// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

function palindrome(str) {
    str = str.toLowerCase();
    return str === reverseString(str);
}
/* to test the function, you can uncomment the following lines */
// let str = prompt("Enter a string to check if it's a palindrome:");
// console.log(palindrome(str));

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
// input: "Mom"
// Output: true



// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.
function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
/* to test the function, you can uncomment the following lines */
// let arr = [1, 5, 3, 9, 2];
// console.log(findMax(arr));


// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9


// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).
function factorial(num) {
    while (num < 0) {
        console.log("Factorial is not defined for negative numbers.");
        num = parseInt(prompt("Please enter a positive number:"));
    }
    let fact = 1 ;
    for ( let i=1 ; i<=num ; i++ ) {
        fact *= i ;
    }
    return fact ;
}
/* to test the function, you can uncomment the following lines */
// let number = parseInt(prompt("Enter a number to calculate its factorial:"));
// console.log(factorial(number));


// Example:
// Input: 5
// Output: 120
//input : -3
// Output: "Factorial is not defined for negative numbers and input a positive number.



// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.
function Prime(num) {
    if (num <= 1) {
        return false;
    }
    for (let i = num - 1 ; i > 1 ; i--) {
        if (num % i == 0) {
            return false;
        }
    }
    return true;
}
/* to test the function, you can uncomment the following lines */
// num = parseInt(prompt("Enter a number to check if it's prime:"));
// console.log(Prime(num));


// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
//input: 1
// Output: false 
//input: -5
// Output: false 




// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).
function removeDuplicates(arr) {
    let setArr = new Set(arr);
    return Array.from(setArr);
}
/* to test the function, you can uncomment the following lines */
// let arr = [1, 2, 2, 3, 4, 4, 5];
// console.log(removeDuplicates(arr));


// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]



// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.
function missingNumber(arr) {
    for ( let i= 0 ; i < arr.length ; i++)
        if (i + 1 != arr[i]) {
            return i + 1 ;
        }
}
/* to test the function, you can uncomment the following lines */
// let arr = [1,2,3,4,6]
// console.log(missingNumber(arr));

//output: 5

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55




// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.
function capitalizeFirstLetter(sentence) {
    let result = "";
    let capital = true;
    for (let i= 0 ; i < sentence.length ; i++){
        if ( sentence[i]=== " "){
            result += " ";
            capital= true;
            continue;
        }
        if (capital === true){
            result += sentence[i].toUpperCase();
            capital = false;
        }
        else{
            result += sentence[i];
        }
    }
    return result;
}
/* to test the function, you can uncomment the following lines */
// sentence = prompt("Enter a sentence to capitalize the first letter of each word:");
// console.log(capitalizeFirstLetter(sentence));


// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"






// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).
function Anagrams(firWord, secWord) {
    firWord = firWord.toLowerCase();
    secWord = secWord.toLowerCase();
    let used = [];
    if (firWord.length !== secWord.length){
        return false;
    }
    for (let i = 0 ; i < firWord.length ; i++ ){
        let check = false ;
        for ( let j = 0 ; j < secWord.length ; j++ ){
            if ( used[j]===true){
                continue;
            }
            if (firWord[i]===secWord[j]){
                check = true;
                used[j] =true;
                break;
            } 
        }
        if ( check === false){
        return false;
        }
    }
    
    return true;
}
/* to test the function, you can uncomment the following lines */
// firWord = prompt (" enter the first word to check if anagram ");
// secWord = prompt ("enter the seconed word to check if anagram ")
// console.log(Anagrams(firWord,secWord));


// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false



// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.
function chunk(arr, size) {
    let result = [];
    let split = [];
    for( let i=0 ; i<arr.length; i++){
        split[split.length] = arr[i];
        if (split.length === size ){
            result[result.length]=split;
            split=[];
        }
    }
    if (split.length > 0){
        result[result.length]=split;
    }
    return result;
}
/* to test the function, you can uncomment the following lines */
// let arr = [1, 2, 3, 4, 5, 6, 7];
// let size = 3;
// console.log(chunk(arr,size))


// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]



// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.
function findPair(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [arr[i], arr[j]];
            }
        }
    }
}
/* to test the function, you can uncomment the following lines */
// arr=[10, 5, 2, 7, 8, 3];
// target=10;
// console.log(findPair(arr,target));


// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]



// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.
function rotate(arr, n) {
    let copy = [...arr];
    let removed = copy.splice(0, n);
    return copy.concat(removed);
}
/* to test the function, you can uncomment the following lines */
// arr = [1, 2, 3, 4, 5];
// n = 2;
// console.log(rotate(arr, n));

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]



// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).
function intersection(arr1, arr2) { 
    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr2[j] === arr1[i]) {
                result.push(arr1[i]);
                break;
            }
        }
    }
    return result;
}
/* to test the function, you can uncomment the following lines */
// let arr1 = [1, 2, 3, 4];
// let arr2 = [3, 4, 5, 6];
// console.log(intersection(arr1, arr2));

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]




// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.
function frequency(word) {
    let counter = {};
    for (let i = 0; i < word.length; i++) {
        let letter = word[i];
        let times = 0;
        for (let j = 0; j < word.length; j++) {
            if (letter === word[j]) {
                times++;
            }
        }
        counter[letter] = times;
    }
    return counter;
}
/* to test the function, you can uncomment the following lines */
// word = prompt("Enter a word to count the frequency of each character:");
// console.log(frequency(word));


// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
// Input: "sidra salkeni"
// output: { s: 3, i: 2, d: 1, r: 1, a: 2, ' ': 1, l: 1, k: 1, e: 1, n: 1 }



// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.
function flatten(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === "object"){
            let inner = flatten(arr[i]);
            for (let j = 0; j < inner.length; j++) {
                result[result.length] = inner[j];
            }
        } 
        else {
            result[result.length] = arr[i];
        }
        
    }
    return result;
}
/* to test the function, you can uncomment the following lines */
// let arr = [1, [2, 3], [4, [5, 6]]];
// console.log(flatten(arr));

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]




// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.
function longestWord(sen) {
    let longest = "";
    let word = "";
    for ( let i=0 ; i <= sen.length ; i++){
        if ( i=== sen.length || sen[i]===" "){
            if (word.length > longest.length){
                longest = word;
            }
            word="";
        }
        else {
            word += sen[i];
        }
    }
    return longest;
}
/* to test the function, you can uncomment the following lines */
// sen = prompt("type a sentence to return the longest word");
// console.log(longestWord(sen));


// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"





// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.
function frequent(arr) {
    let counter = frequency(arr);
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (counter[arr[i]] > counter[max]) {
            max = arr[i];
        }
    }
    return max;
}
/* to test the function, you can uncomment the following lines */
// let arr = [1, 2, 3, 2, 2, 4, 5, 2];
// console.log(frequent(arr));
// let arr2 = ['a', 'b', 'c', 'a', 'b', 'a'];
// console.log(frequent(arr2));

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'



// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.
function sortByAge(arr) {
    let result = [...arr];
    for (let i = 0; i < result.length - 1; i++) {
        for (let j = 0; j < result.length - i - 1; j++) {
            if (result[j].age > result[j + 1].age) {
                let temp = result[j];
                result[j] = result[j + 1];
                result[j + 1] = temp;
            }
        }
    }
    return result;
}
/* to test the function, you can uncomment the following lines */
// let arr = [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }];
// console.log(sortByAge(arr));

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)





// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.
function nonRepeating(str) {
    let counts = frequency(str);
    for (let i = 0; i < str.length; i++) {
        if (counts[str[i]] === 1) {
            return str[i];
        }
    }
    return null; 
}
/* to test the function, you can uncomment the following lines */
// str = prompt("Enter a string to find the first non-repeating character:");
// console.log(nonRepeating(str));


// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)



// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.
function exist(arr, x) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === x) {
            return true;
        }
    }
    return false;
}
function difference(arr1, arr2) {
    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        if (!exist(arr2, arr1[i])) {
            result.push(arr1[i]);
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        if (!exist(arr1, arr2[i])) {
            result.push(arr2[i]);
        }
    }
    return result;
}
/* to test the function, you can uncomment the following lines */
// let arr1 = [1, 2, 3];
// let arr2 = [3, 4, 5];
// console.log(difference(arr1, arr2));


// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]