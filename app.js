/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/
let firstNumber = null;
let secondNumber = null;
let operation = null;

/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display');
const calculator = document.querySelector('#calculator');
const clearAll = document.querySelector('#clear');
const equals = document.querySelector('.equals');
// const buttons = document.querySelector('.button');
const operators = document.querySelectorAll('.operator');
const numbers = document.querySelectorAll('.number');

/*----------------------------- Event Listeners -----------------------------*/


numbers.forEach((number) => {
  number.addEventListener('click', (event) => {
    //View number in the display, when adding number, append
    updateDisplay(event);
    console.log('inside number', event.target.innerText);
  })
});

//event listener for operator, and store the number in the firstNumber variable
operators.forEach((operator) => {
  operator.addEventListener('click', (event) => {
    firstNumber = Number(display.innerText);

    console.log('inside operator', event.target.innerText);
    operation = event.target.innerText;
    updateDisplay(event);

  } )
});
  console.log(equals);

const updateDisplay = (event) => {
  display.innerText = display.innerText + event.target.innerText;
  
}

//event listener for equals 
equals.addEventListener('click', () => {
  secondNumber = display.innerText.split(operation)[1];
  secondNumber = Number(secondNumber);
  calculate();
});

clearAll.addEventListener('click', () => {
  reset();

});

const reset = () => {
  firstNumber = null;
  secondNumber = null;
  operation = null;
  display.innerText = '0';  
};



const calculate = () => {
  let total;
  if (operation === '+') {
    total = firstNumber + secondNumber;
  } else if (operation === '-') {
    total = firstNumber - secondNumber;
  }  else if (operation === '*') {
     total = firstNumber * secondNumber;
  } else if (operation === '/') {
     total = firstNumber / secondNumber;
  }
  display.innerText = total;
  };

display.innerText = '0';




