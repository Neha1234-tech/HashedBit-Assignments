// Create an object called person with properties for name, age, and occupation. Write a function that logs a greeting message using these properties.

let person = {
  name: "Neha",
  age: 22,
  occupation: "Engineer"
};

function greetPerson(p) {
  console.log(`Hello, my name is ${p.name}. I am ${p.age} years old and I work as a ${p.occupation}.`);
}

greetPerson(person);
