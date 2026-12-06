const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keysEl = document.querySelector(".keys");

let current = "0";
let previous = "";
let operator = null;
let shouldReset = false;

function formatNumber(val) {
  return val.replace(".", ",");
}

function updateDisplay() {
  resultEl.textContent = formatNumber(current);
  const opSymbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  expressionEl.textContent =
    previous && operator ? `${formatNumber(previous)} ${opSymbols[operator]}` : "";
}

function appendDigit(digit) {
  if (shouldReset) {
    current = digit === "." ? "0." : digit;
    shouldReset = false;
    updateDisplay();
    return;
  }
  if (digit === "." && current.includes(".")) return;
  if (current === "0" && digit !== ".") {
    current = digit;
  } else {
    current += digit;
  }
  updateDisplay();
}

function chooseOperator(nextOp) {
  if (operator && !shouldReset) {
    calculate();
  }
  previous = current;
  operator = nextOp;
  shouldReset = true;
  updateDisplay();
}

function calculate() {
  if (!operator || previous === "") return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let res;

  switch (operator) {
    case "+":
      res = a + b;
      break;
    case "-":
      res = a - b;
      break;
    case "*":
      res = a * b;
      break;
    case "/":
      if (b === 0) {
        current = "Fehler";
        previous = "";
        operator = null;
        shouldReset = true;
        updateDisplay();
        return;
      }
      res = a / b;
      break;
    default:
      return;
  }

  current = String(Number(res.toPrecision(12)));
  previous = "";
  operator = null;
  shouldReset = true;
  updateDisplay();
}

function clearAll() {
  current = "0";
  previous = "";
  operator = null;
  shouldReset = false;
  updateDisplay();
}

function backspace() {
  if (shouldReset || current === "Fehler") {
    clearAll();
    return;
  }
  current = current.length > 1 ? current.slice(0, -1) : "0";
  updateDisplay();
}

function percent() {
  if (current === "Fehler") return;
  current = String(Number((parseFloat(current) / 100).toPrecision(12)));
  updateDisplay();
}

keysEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const { value, action } = btn.dataset;
  if (value !== undefined) {
    if (["+", "-", "*", "/"].includes(value)) {
      chooseOperator(value);
    } else {
      appendDigit(value);
    }
    return;
  }

  if (action === "clear") clearAll();
  if (action === "backspace") backspace();
  if (action === "percent") percent();
  if (action === "equals") calculate();
});

document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") appendDigit(e.key);
  else if (e.key === "." || e.key === ",") appendDigit(".");
  else if (["+", "-", "*", "/"].includes(e.key)) chooseOperator(e.key);
  else if (e.key === "Enter" || e.key === "=") calculate();
  else if (e.key === "Backspace") backspace();
  else if (e.key === "Escape") clearAll();
  else if (e.key === "%") percent();
});

updateDisplay();
