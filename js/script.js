
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

let currentInput = '0';
let operator = null;
let firstOperand = null;
let waitingForSecondOperand = false;

function updateDisplay() {
  display.value = currentInput;
}

function inputDigit(digit) {
  if (waitingForSecondOperand) {
    currentInput = digit;
    waitingForSecondOperand = false;
  } else {
    currentInput = currentInput === '0' ? digit : currentInput + digit;
  }
}

function inputDecimal() {
  if (waitingForSecondOperand) {
    currentInput = '0.';
    waitingForSecondOperand = false;
    return;
  }
  if (!currentInput.includes('.')) {
    currentInput += '.';
  }
}

function handleOperator(nextOperator) {
  const inputValue = parseFloat(currentInput);

  if (operator && waitingForSecondOperand) {
    operator = nextOperator;
    return;
  }

  if (firstOperand == null) {
    firstOperand = inputValue;
  } else if (operator) {
    const result = calculate(firstOperand, inputValue, operator);
    currentInput = `${parseFloat(result.toFixed(10))}`;
    firstOperand = result;
  }

  operator = nextOperator;
  waitingForSecondOperand = true;
}

function calculate(first, second, operator) {
  switch (operator) {
    case 'add': return first + second;
    case 'subtract': return first - second;
    case 'multiply': return first * second;
    case 'divide': return second === 0 ? 'Error' : first / second;
    default: return second;
  }
}

function resetCalculator() {
  currentInput = '0';
  operator = null;
  firstOperand = null;
  waitingForSecondOperand = false;
}

function backspace() {
  if (waitingForSecondOperand) return;
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
}

// Button click handler
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const buttonContent = button.textContent;

    if (!action) {
      // Number or decimal
      if (buttonContent === '.') {
        inputDecimal();
      } else {
        inputDigit(buttonContent);
      }
      updateDisplay();
    } else if (action === 'clear') {
      resetCalculator();
      updateDisplay();
    } else if (action === 'backspace') {
      backspace();
      updateDisplay();
    } else if (action === 'equals') {
      if (operator && !waitingForSecondOperand) {
        const result = calculate(firstOperand, parseFloat(currentInput), operator);
        currentInput = `${result === 'Error' ? result : parseFloat(result.toFixed(10))}`;
        operator = null;
        firstOperand = null;
        waitingForSecondOperand = false;
        updateDisplay();
      }
    } else {
      handleOperator(action);
      updateDisplay();
    }
  });
});

// Initialize display
updateDisplay();


// ========== 2D Animated Background ==========
const canvas = document.getElementById('backgroundCanvas');
const ctx = canvas.getContext('2d');

let width, height;

function initCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
}

class Bubble {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.radius = Math.random() * 8 + 2;
    this.speedY = Math.random() * 1 + 0.5;
    this.color = `rgba(0, 255, 255, ${Math.random() * 0.5 + 0.2})`;
  }

  update() {
    this.y -= this.speedY;
    if (this.y + this.radius < 0) {
      this.x = Math.random() * width;
      this.y = height + this.radius;
      this.radius = Math.random() * 8 + 2;
      this.speedY = Math.random() * 1 + 0.5;
      this.color = `rgba(0, 255, 255, ${Math.random() * 0.5 + 0.2})`;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.shadowColor = '#0ff';
    ctx.shadowBlur = 10;
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

let bubbles = [];
const bubbleCount = 80;

function initBubbles() {
  bubbles = [];
  for (let i = 0; i < bubbleCount; i++) {
    bubbles.push(new Bubble());
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);

  bubbles.forEach(bubble => {
    bubble.update();
    bubble.draw();
  });

  requestAnimationFrame(animate);
}

function setup() {
  initCanvas();
  initBubbles();
  animate();
}

window.addEventListener('resize', () => {
  initCanvas();
  initBubbles();
});

setup();
