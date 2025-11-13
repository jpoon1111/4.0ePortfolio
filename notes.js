console.log('Hello');



/**
// let a = 1; // Initialize a with 1
// let b = 2; // Initialize b with 2

// a = (b += a -= b) - a; // Complex operations involving a and b
// console.log(a, b); // Output the final values of a and b
// Step-by-Step Breakdown
// Initial Values:
// a = 1
// b = 2
// Inner Operations:
// Start with the expression a = (b += a -= b) - a.
// The operations inside the parentheses need to be computed first due to the order of operations.
// Calculate a -= b:
// This means subtract b from a and assign the result to a.
// Calculating:
// a -= b → 1 - 2 → a becomes -1.
// Now, we have:
// a = -1
// b = 2
// Calculate b += a:
// This operation will now be evaluated, where a is currently -1.
// Calculating:
// b += a → 2 + (-1) → b becomes 1.
// Now, we have:
// a = -1
// b = 1
// Evaluate the Full Expression:
// Now substitute back into the original assignment:
// a = (1) - (-1) → which simplifies to:
// a = 1 + 1 → a becomes 2.
// Final Values:
// At this point:
// a = 2
// b = 1
// Output:
// The output of console.log(a, b); will therefore be:
// 2 1
// Summary
// After executing the code, the final output will be:

// 2 1

// This reflects the final values of a and b after all the operations have been performed.
*/


/**************
 * 
 *             reverse array
 * 
 */
 // Alternatively, if you want to reverse the array manually using a loop, you can do it like this:

// javascript

// Copy Code
// let arr = [1, 2, 3, 4, 5];

// for (let i = 0; i < Math.floor(arr.length / 2); i++) {
//     [arr[i], arr[arr.length - 1 - i]] = [arr[arr.length - 1 - i], arr[i]];
// }

// console.log(arr); // Output: [5, 4, 3, 2, 1]
// Explanation
// The reverse() method modifies the original array, reversing its order.
// The manual loop approach iterates through the first half of the array, swapping elements with their counterparts from the end of the array, effectively reversing it in place.

// javascript

// Copy Code
// let arr = [1, 2, 3, 4, 5];

// for (let i = 0; i < Math.floor(arr.length / 2); i++) {
//     [arr[i], arr[arr.length - 1 - i]] = [arr[arr.length - 1 - i], arr[i]];
// }

// console.log(arr); // Output: [5, 4, 3, 2, 1]explain
//  step by step each move


// .
// GPT-4o mini
// Here's a detailed step-by-step explanation of how the code reverses the array:

// javascript

// Copy Code
// let arr = [1, 2, 3, 4, 5];

// for (let i = 0; i < Math.floor(arr.length / 2); i++) {
//     [arr[i], arr[arr.length - 1 - i]] = [arr[arr.length - 1 - i], arr[i]];
// }

// console.log(arr); // Output: [5, 4, 3, 2, 1]
// Step-by-Step Breakdown
// Initialization:
// The array arr is initialized with the values [1, 2, 3, 4, 5].
// The length of the array is 5.
// Determining Loop Range:
// The loop condition uses Math.floor(arr.length / 2), which calculates how many iterations are needed to reverse the array.
// In this case: Math.floor(5 / 2) equals 2, meaning the loop will run for i = 0 and i = 1.
// Iteration 1 (i = 0):
// Before the swap:
// arr[0] = 1 (first element)
// arr[4] = 5 (last element)
// The swap occurs:
// [arr[0], arr[4]] = [arr[4], arr[0]];
// The values are exchanged, so now:
// arr[0] becomes 5
// arr[4] becomes 1
// The array now looks like: [5, 2, 3, 4, 1].
// Iteration 2 (i = 1):
// Before the swap:
// arr[1] = 2 (second element)
// arr[3] = 4 (fourth element)
// The swap occurs:
// [arr[1], arr[3]] = [arr[3], arr[1]];
// The values are exchanged, so now:
// arr[1] becomes 4
// arr[3] becomes 2
// The final state of the array is: [5, 4, 3, 2, 1].
// Loop End:
// The loop exits after completing two iterations, as i can only take values 0 and 1.
// Final Output:
// The modified array arr is logged to the console, displaying [5, 4, 3, 2, 1].
// Key Concepts
// In-Place Swapping: The code uses destructuring assignment to swap values without needing a temporary variable.
// Halfway Iteration: By iterating only halfway through the array, the function efficiently swaps elements and avoids unnecessary operations.
// With this method, the array is reversed efficiently and directly within the original array context.
 






/**
 * copy text to text editor
 * 
 */


// function clickHandle (){
//     let text = document.querySelector('#text');
//     copyToClipboard(text.innerText);
// }

// const copyToClipboard = (str =>{
//     const elem = document.createElement ('textarea');
//     elem.value - str;
//     document.body.appendChild(elem);
//     elem.select();
//     document.execCommand("copy");
//     document.body.removeChild(elem);
// });

// document.getElementById('copy').addEventListener("click", clickHandle);

