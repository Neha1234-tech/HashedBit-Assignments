// Given an object with various properties, write a function that returns an array of the object’s keys using Object.keys().

function getObjectKeys(obj) {
  return Object.keys(obj);
}

let car = { brand: "Toyota", model: "Corolla", year: 2022 };
console.log(getObjectKeys(car)); 
