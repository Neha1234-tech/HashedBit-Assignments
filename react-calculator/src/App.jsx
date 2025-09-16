import { useState } from "react";
import "./App.css"; // Importing the CSS file

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const calculate = (operator) => {
    const a = Number(num1);
    const b = Number(num2);

    if (operator === "+") setResult(a + b);
    if (operator === "-") setResult(a - b);
    if (operator === "*") setResult(a * b);
    if (operator === "/") {
      if (b === 0) {
        setResult("❌ Cannot divide by zero");
      } else {
        setResult(a / b);
      }
    }
  };

  return (
    <div className="calculator-container">
      <h1 className="title">React Calculator</h1>

      <div className="inputs">
        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={() => calculate("+")}>+</button>
        <button onClick={() => calculate("-")}>−</button>
        <button onClick={() => calculate("*")}>×</button>
        <button onClick={() => calculate("/")}>÷</button>
      </div>

      <div className="result">
        <span>Result: </span>
        <strong>{result}</strong>
      </div>
    </div>
  );
}

export default App;
