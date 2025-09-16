// Create an array of numbers and write a function that uses the reduce() method to calculate the sum of all the numbers in the array.

function sumArray(arr) {
  return arr.reduce((acc, num) => acc + num, 0);
}

let numbers2 = [1, 2, 3, 4, 5];
console.log(sumArray(numbers2)); 
