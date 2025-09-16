//You need to write a function findTax() that takes a number type variable as an argument which is the
// salary of a person. You need to calculate the tax amount on hus salary by using the Js switch control
// flow. The tax rates are given below.
function findTax(salary) {
    let tax = 0;

    // true is used so that each case works like if-else conditions
    switch (true) {
        case (salary > 0 && salary <= 500000):
            tax = 0; // 0% tax
            break;

        case (salary > 500000 && salary <= 1000000):
            tax = salary * 0.10; // 10% tax
            break;

        case (salary > 1000000 && salary <= 1500000):
            tax = salary * 0.20; // 20% tax
            break;

        case (salary > 1500000):
            tax = salary * 0.30; // 30% tax
            break;

        default:
            tax = "Invalid salary amount!";
    }

    return tax;
}

// Example usage:
console.log(findTax(400000));  // 0
console.log(findTax(750000));  // 75000
console.log(findTax(1200000)); // 240000
console.log(findTax(2000000)); // 600000
console.log(findTax(-100));    // Invalid salary amount!