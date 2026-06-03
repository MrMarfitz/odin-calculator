 const display = document.querySelector("#display");
const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearButton = document.querySelector("[data-action='clear']");
const equalsButton = document.querySelector("[data-action='equals']");
const decimalButton = document.querySelector("[data-action='decimal']");
const backspaceButton = document.querySelector("[data-action='backspace']");

let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let shouldResetDisplay = false;

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "Nice try. You can't divide by zero.";
  }

  return a / b;
}

function operate(operator, a, b) {
  const numberA = Number(a);
  const numberB = Number(b);

  if (operator === "+") return add(numberA, numberB);
  if (operator === "-") return subtract(numberA, numberB);
  if (operator === "×") return multiply(numberA, numberB);
  if (operator === "÷") return divide(numberA, numberB);

  return numberB;
}

function updateDisplay(value) {
  display.textContent = value.toString().slice(0, 14);
}

function inputNumber(number) {
  if (display.textContent === "0" || shouldResetDisplay) {
    display.textContent = "";
    shouldResetDisplay = false;
  }

  display.textContent += number;
}

function inputDecimal() {
  if (shouldResetDisplay) {
    display.textContent = "0";
    shouldResetDisplay = false;
  }

  if (!display.textContent.includes(".")) {
    display.textContent += ".";
  }
}

function handleOperator(operator) {
  if (currentOperator !== null && shouldResetDisplay) {
    currentOperator = operator;
    return;
  }

  if (firstNumber === "") {
    firstNumber = display.textContent;
  } else if (currentOperator !== null) {
    secondNumber = display.textContent;
    const result = operate(currentOperator, firstNumber, secondNumber);

    if (typeof result === "string") {
      updateDisplay(result);
      clearStateAfterError();
      return;
    }

    firstNumber = roundResult(result).toString();
    updateDisplay(firstNumber);
  }

  currentOperator = operator;
  shouldResetDisplay = true;
}

function calculate() {
  if (currentOperator === null || shouldResetDisplay) {
    return;
  }

  secondNumber = display.textContent;
  const result = operate(currentOperator, firstNumber, secondNumber);

  if (typeof result === "string") {
    updateDisplay(result);
    clearStateAfterError();
    return;
  }

  updateDisplay(roundResult(result));
  firstNumber = roundResult(result).toString();
  currentOperator = null;
  shouldResetDisplay = true;
}

function roundResult(number) {
  return Math.round(number * 1000000) / 1000000;
}

function clearCalculator() {
  firstNumber = "";
  secondNumber = "";
  currentOperator = null;
  shouldResetDisplay = false;
  updateDisplay("0");
}

function clearStateAfterError() {
  firstNumber = "";
  secondNumber = "";
  currentOperator = null;
  shouldResetDisplay = true;
}

function backspace() {
  if (shouldResetDisplay) {
    return;
  }

  if (display.textContent.length === 1) {
    updateDisplay("0");
  } else {
    display.textContent = display.textContent.slice(0, -1);
  }
}

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    inputNumber(button.dataset.number);
  });
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    handleOperator(button.dataset.operator);
  });
});

equalsButton.addEventListener("click", calculate);
clearButton.addEventListener("click", clearCalculator);
decimalButton.addEventListener("click", inputDecimal);
backspaceButton.addEventListener("click", backspace);

document.addEventListener("keydown", (event) => {
  if (event.key >= "0" && event.key <= "9") {
    inputNumber(event.key);
  }

  if (event.key === ".") {
    inputDecimal();
  }

  if (event.key === "+" || event.key === "-") {
    handleOperator(event.key);
  }

  if (event.key === "*") {
    handleOperator("×");
  }

  if (event.key === "/") {
    handleOperator("÷");
  }

  if (event.key === "Enter" || event.key === "=") {
    calculate();
  }

  if (event.key === "Backspace") {
    backspace();
  }

  if (event.key === "Escape") {
    clearCalculator();
  }
});