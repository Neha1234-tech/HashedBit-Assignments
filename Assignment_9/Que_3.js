// Write a function that takes an array as an argument, adds a new element to the end of the array using push(), and then removes the last element using pop(). Return the modified array.

function modifyArray(arr, newElement) {
  arr.push(newElement); 
  arr.pop();            
  return arr;
}

let numbers = [1, 2, 3];
console.log(modifyArray(numbers, 4)); 
