// Create an array of states in India. Remove all the names starting with vowels from the list. 
// Use array.filter.
states = ["Maharshtra", "Goa", "Punjab", "Haryana", "Rajasthan", "Assam", "Uttar Pradesh", "Odisha"];
const result = states.filter((state) => !['A', 'E', 'I', 'O', 'U'].includes(state[0].toUpperCase()));
console.log(result); // [ 'Maharshtra', 'Punjab', 'Haryana', 'Rajasthan' ]
