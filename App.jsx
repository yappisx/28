import React, { useState } from "react";

const OPERATORS = "+-*/";

function App() {
  const [display, setDisplay] = useState("0");

  const setDisplayNumber = (value) => {
    if (Number.isFinite(value)) {
      setDisplay(value.toString());
    } else {
      setDisplay("Error");
    }
  };

  const getCurrentValue = () => {
    const num = Number(display.replace(",", "."));
    return num;
  };

  const handleFunc = (funcName) => {
    const x = getCurrentValue();
    let result;

    switch (funcName) {
      case "sin":
        result = Math.sin(x);
        break;
      case "cos":
        result = Math.cos(x);
        break;
      case "square":
        result = x * x;
        break;
      case "cube":
        result = x * x * x;
        break;
      case "sqrt":
        result = x < 0 ? NaN : Math.sqrt(x);
        break;
      case "inv":
        result = x === 0 ? NaN : 1 / x;
        break;
      default:
        return;
    }

    setDisplayNumber(result);
  };

  const handleAppendValue = (val) => {
    setDisplay((prev) => {
      if (prev === "0" || prev === "Error") return val;
      return prev + val;
    });
  };

  const handleOperator = (op) => {
    setDisplay((prev) => {
      if (prev === "Error") return prev;

      const lastChar = prev[prev.length - 1];

      if (prev === "0" && op === "-") {
        return "-";
      }

      if (OPERATORS.includes(lastChar)) {
        return prev.slice(0, -1) + op;
      }

      return prev + op;
    });
  };

  const handleClear = () => setDisplay("0");

  const handleBackspace = () => {
    setDisplay((prev) => {
      if (prev === "Error") return "0";
      if (prev.length <= 1) return "0";
      return prev.slice(0, -1);
    });
  };

  const handleEquals = () => {
    const expression = (display || "0").replace(",", ".");

    if (!/^[0-9+\-*/. ]+$/.test(expression)) {
      setDisplay("Error");
      return;
    }

    try {
      const result = eval(expression);
      setDisplayNumber(result);
    } catch (e) {
      setDisplay("Error");
    }
  };

  return (
    <div className="calculator-wrapper">
      <div className="calculator">
        <div className="display">{display}</div>
        <div className="buttons">
          <button className="btn btn-secondary" onClick={handleClear}>
            AC
          </button>
          <button className="btn btn-secondary" onClick={handleBackspace}>
            ⌫
          </button>
          <button className="btn btn-func" onClick={() => handleFunc("sin")}>
            sin
          </button>
          <button className="btn btn-func" onClick={() => handleFunc("cos")}>
            cos
          </button>

          <button
            className="btn btn-func"
            onClick={() => handleFunc("square")}
          >
            x²
          </button>
          <button className="btn btn-func" onClick={() => handleFunc("cube")}>
            x³
          </button>
          <button className="btn btn-func" onClick={() => handleFunc("sqrt")}>
            √x
          </button>
          <button className="btn btn-func" onClick={() => handleFunc("inv")}>
            1/x
          </button>

          <button className="btn" onClick={() => handleAppendValue("7")}>
            7
          </button>
          <button className="btn" onClick={() => handleAppendValue("8")}>
            8
          </button>
          <button className="btn" onClick={() => handleAppendValue("9")}>
            9
          </button>
          <button className="btn btn-op" onClick={() => handleOperator("/")}>
            ÷
          </button>

          <button className="btn" onClick={() => handleAppendValue("4")}>
            4
          </button>
          <button className="btn" onClick={() => handleAppendValue("5")}>
            5
          </button>
          <button className="btn" onClick={() => handleAppendValue("6")}>
            6
          </button>
          <button className="btn btn-op" onClick={() => handleOperator("*")}>
            ×
          </button>

          <button className="btn" onClick={() => handleAppendValue("1")}>
            1
          </button>
          <button className="btn" onClick={() => handleAppendValue("2")}>
            2
          </button>
          <button className="btn" onClick={() => handleAppendValue("3")}>
            3
          </button>
          <button className="btn btn-op" onClick={() => handleOperator("-")}>
            −
          </button>

          <button className="btn" onClick={() => handleAppendValue("0")}>
            0
          </button>
          <button className="btn" onClick={() => handleAppendValue(".")}>
            .
          </button>
          <button className="btn btn-equal" onClick={handleEquals}>
            =
          </button>
          <button className="btn btn-op" onClick={() => handleOperator("+")}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

