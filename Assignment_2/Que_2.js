// Write a Function to Calculate which can add, subtract, multiply and divide two numbers. 
// use switch inside function
function calculate(num1, num2, operator) {
    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;

        case '-':
            result = num1 - num2;
            break;

        case '*':
            result = num1 * num2;
            break;

        case '/':
            if (num2 !== 0) {
                result = num1 / num2;
            } else {
                result = "Error: Division by zero not allowed!";
            }
            break;

        default:
            result = "Invalid operator! Use +, -, *, or /";
    }

    return result;
}

// Example usage:
console.log(calculate(10, 5, '+')); // 15
console.log(calculate(10, 5, '-')); // 5
console.log(calculate(10, 5, '*')); // 50
console.log(calculate(10, 5, '/')); // 2
console.log(calculate(10, 0, '/')); // Error: Division by zero not allowed!