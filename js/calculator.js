// Kalkulator Sederhana - JavaScript Logic
const display = document.getElementById('display');
let currentValue = '0';
let previousValue = null;
let operation = null;
let waitingForOperand = false;

// Update display
function updateDisplay() {
  display.textContent = currentValue.length > 12 ? 
    parseFloat(currentValue).toExponential(6) : currentValue;
}

// Input digit
function inputDigit(digit) {
  if (waitingForOperand) {
    currentValue = String(digit);
    waitingForOperand = false;
  } else {
    currentValue = currentValue === '0' ? String(digit) : currentValue + digit;
  }
}

// Input decimal
function inputDecimal() {
  if (waitingForOperand) {
    currentValue = '0.';
    waitingForOperand = false;
  } else if (currentValue.indexOf('.') === -1) {
    currentValue += '.';
  }
}

// Clear all
function clear() {
  currentValue = '0';
  previousValue = null;
  operation = null;
  waitingForOperand = false;
}

// Delete last digit
function deleteDigit() {
  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
}

// Percent
function percent() {
  const value = parseFloat(currentValue);
  currentValue = String(value / 100);
}

// Perform operation
function performOperation(nextOp) {
  const inputValue = parseFloat(currentValue);
  
  if (previousValue === null) {
    previousValue = inputValue;
  } else if (operation) {
    const result = calculate(previousValue, inputValue, operation);
    currentValue = String(result);
    previousValue = result;
  }
  
  waitingForOperand = true;
  operation = nextOp;
}

// Calculate result
function calculate(first, second, op) {
  switch(op) {
    case 'add': return first + second;
    case 'subtract': return first - second;
    case 'multiply': return first * second;
    case 'divide': return second !== 0 ? first / second : 0;
    default: return second;
  }
}

// Event listeners
document.querySelectorAll('.btn-num').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.num) inputDigit(btn.dataset.num);
    updateDisplay();
  });
});

document.querySelectorAll('button[data-action]').forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    
    if (['add','subtract','multiply','divide'].includes(action)) {
      performOperation(action);
    } else if (action === 'equals') {
      performOperation(null);
      operation = null;
      previousValue = null;
      waitingForOperand = false;
    } else if (action === 'clear') clear();
    else if (action === 'delete') deleteDigit();
    else if (action === 'percent') percent();
    else if (action === 'decimal') inputDecimal();
    
    updateDisplay();
  });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (/[0-9]/.test(e.key)) inputDigit(e.key);
  else if (e.key === '.') inputDecimal();
  else if (e.key === 'Enter' || e.key === '=') performOperation(null);
  else if (e.key === 'Escape') clear();
  else if (e.key === 'Backspace') deleteDigit();
  else if (e.key === '+') performOperation('add');
  else if (e.key === '-') performOperation('subtract');
  else if (e.key === '*') performOperation('multiply');
  else if (e.key === '/') { e.preventDefault(); performOperation('divide'); }
  else if (e.key === '%') percent();
  
  updateDisplay();
});
