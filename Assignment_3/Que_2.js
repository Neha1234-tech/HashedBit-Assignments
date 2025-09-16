// Let str = "I love my India"
// Output expected = "India my love I"

let str = "I love my India";
let words = str.split(" ");
let reversedWords = words.reverse();
let reversedStr = reversedWords.join(" ");
console.log(reversedStr); // Output: "India my love I"
