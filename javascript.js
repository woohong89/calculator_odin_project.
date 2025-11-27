//I need a function that contain all basic math operations like addition, subtraction, multiplication, and division. and test them in my browser's console.
function calculate(num1, operator, num2) {
  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    case '/':
      if (num2 !== 0) {
        return num1 / num2;
      } else {
        return 'Error: Division by zero';
      }
    default:
      return 'Error: Invalid operator';
  }
}
// calculate operation will consist of number, an operator and another number. // example. 3+5. create three variables, one for each part of the operation. i need to use this variables to update my display.
let number1 = 10;
let operator = '+';
let number2 = 5;

// Testing the function in the browser's console
console.log(calculate(number1, operator, number2)); // Output: 15

operator = '-';
console.log(calculate(number1, operator, number2)); // Output: 5

operator = '*';
console.log(calculate(number1, operator, number2)); // Output: 50

operator = '/';
console.log(calculate(number1, operator, number2)); // Output: 2

operator = '/';
number2 = 0;
console.log(calculate(number1, operator, number2)); // Output: Error: Division by zero

operator = '%';
console.log(calculate(number1, operator, number2)); // Output: Error: Invalid operator

//New function operate that takes an operator and two numbers and then calls one of the above function on the numbers.
function operate(operator, num1, num2) {
  return calculate(num1, operator, num2);
}

// Testing the operate function in the browser's console
console.log(operate('+', 8, 2)); // Output: 10
console.log(operate('-', 8, 2)); // Output: 6
console.log(operate('*', 8, 2)); // Output: 16
console.log(operate('/', 8, 2)); // Output: 4
console.log(operate('/', 8, 0)); // Output: Error: Division by zero
console.log(operate('%', 8, 2)); // Output: Error: Invalid operator

//
// VARIABLES - These are the calculator's "memory"
//

// What's currently shown on screen
let displayValue = '0';

// The first number you type (like "12" in "12 + 7")
let firstNumber = null;

// The operator you choose (like "+" in "12 + 7")
let currentOperator = null;

// Did we just show a result? This helps us know if we should clear the screen when typing a new number
let waitingForNewNumber = false;

//
// FUNCTION: Update the actual display on screen
//
function updateDisplay() {
  const display = document.querySelector('.display');
  display.textContent = displayValue;
}

//
// FUNCTION: When a number button is clicked
//
function inputDigit(digit) {
  // If we just showed a result (like "19" from 12+7), start fresh
  if (waitingForNewNumber) {
    displayValue = digit;
    waitingForNewNumber = false;
  } else {
    // Otherwise, add the digit to what's already there
    // (If display shows "0", replace it; otherwise append)
    displayValue = displayValue === '0' ? digit : displayValue + digit;
  }
  updateDisplay();
}

// FUNCTION: When a decimal point is clicked
//
function inputDecimal() {
  // Don't add another decimal if there's already one
  if (!displayValue.includes('.')) {
    displayValue += '.';
    updateDisplay();
  }
}

// FUNCTION: When an operator button is clicked (+, -, *, /)
//
function handleOperator(nextOperator) {
  const inputValue = parseFloat(displayValue);

  // If we already have a first number and operator, and user typed a second number,
  // calculate the result FIRST before setting the new operator
  if (currentOperator !== null && !waitingForNewNumber) {
    const result = operate(currentOperator, firstNumber, inputValue);

    // Handle division by zero
    if (result === 'Error: Division by zero') {
      displayValue = 'Nice try, Einstein! 🤓';
      firstNumber = null;
      currentOperator = null;
      waitingForNewNumber = true;
      updateDisplay();
      return;
    }

    // Round long decimals to avoid overflow
    displayValue = String(Math.round(result * 100000000) / 100000000);
    firstNumber = result;
  } else {
    // This is the first number
    firstNumber = inputValue;
  }

  waitingForNewNumber = true;
  currentOperator = nextOperator;
  updateDisplay();
}

//
// FUNCTION: When the equals button is clicked
//
function calculateResult() {
  const inputValue = parseFloat(displayValue);

  // Make sure we have everything we need
  if (currentOperator === null || waitingForNewNumber) {
    return; // Don't do anything if we don't have a complete equation
  }

  const result = operate(currentOperator, firstNumber, inputValue);

  // Handle division by zero
  if (result === 'Error: Division by zero') {
    displayValue = "Can't divide by 0! 🙅";
    firstNumber = null;
    currentOperator = null;
    waitingForNewNumber = true;
    updateDisplay();
    return;
  }

  // Round long decimals
  displayValue = String(Math.round(result * 100000000) / 100000000);
  firstNumber = null;
  currentOperator = null;
  waitingForNewNumber = true;
  updateDisplay();
}

//
// FUNCTION: When the clear button is clicked
//
function clearCalculator() {
  displayValue = '0';
  firstNumber = null;
  currentOperator = null;
  waitingForNewNumber = false;
  updateDisplay();
}

//
// FUNCTION: When the delete button is clicked
//
function deleteDigit() {
  // Remove the last character
  if (displayValue.length > 1) {
    displayValue = displayValue.slice(0, -1);
  } else {
    displayValue = '0';
  }
  updateDisplay();
}

//
// SET UP EVENT LISTENERS - Connect buttons to functions!
//
document.addEventListener('DOMContentLoaded', function () {
  // Get all the number buttons and add click listeners
  const numberButtons = document.querySelectorAll('.number');
  numberButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // Get the text from the button (like "7" or ".")
      const digit = button.textContent;
      if (digit === '.') {
        inputDecimal();
      } else {
        inputDigit(digit);
      }
    });
  });

  // Get all operator buttons and add click listeners
  const operatorButtons = document.querySelectorAll('.operator');
  operatorButtons.forEach((button) => {
    button.addEventListener('click', () => {
      handleOperator(button.textContent);
    });
  });

  // Equals button
  const equalsButton = document.querySelector('.equals');
  equalsButton.addEventListener('click', calculateResult);

  // Clear button
  const clearButton = document.querySelector('.clear');
  clearButton.addEventListener('click', clearCalculator);

  // Delete button
  const deleteButton = document.querySelector('.delete');
  deleteButton.addEventListener('click', deleteDigit);

  // Initialize the display
  updateDisplay();
});
