let current = '0';
let previous = '';
let operator = null;
let resetNext = false;

const resultEl = document.getElementById('result');
const exprEl   = document.getElementById('expression');

function updateDisplay() {
  resultEl.textContent = current.length > 10
    ? parseFloat(current).toExponential(4)
    : current;
}

function appendNum(num) {
  if (resetNext) {
    current = num;
    resetNext = false;
  } else {
    current = current === '0' ? num : current + num;
  }
  updateDisplay();
}

function appendDot() {
  if (resetNext) { current = '0'; resetNext = false; }
  if (!current.includes('.')) current += '.';
  updateDisplay();
}

function setOp(op) {
  if (operator && !resetNext) calculate();
  previous = current;
  operator = op;
  resetNext = true;
  const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  exprEl.textContent = `${previous} ${symbols[op]}`;
}

function calculate() {
  if (!operator || resetNext) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  exprEl.textContent = `${previous} ${symbols[operator]} ${current} =`;
  let res;
  switch (operator) {
    case '+': res = a + b; break;
    case '-': res = a - b; break;
    case '*': res = a * b; break;
    case '/': res = b === 0 ? 'Error' : a / b; break;
  }
  current = String(parseFloat(res.toFixed(10)));
  operator = null;
  resetNext = true;
  updateDisplay();
}

function clearAll() {
  current = '0';
  previous = '';
  operator = null;
  resetNext = false;
  exprEl.textContent = '';
  updateDisplay();
}

function toggleSign() {
  current = String(parseFloat(current) * -1);
  updateDisplay();
}

function percent() {
  current = String(parseFloat(current) / 100);
  updateDisplay();
}

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') appendNum(e.key);
  else if (e.key === '.') appendDot();
  else if (e.key === '+') setOp('+');
  else if (e.key === '-') setOp('-');
  else if (e.key === '*') setOp('*');
  else if (e.key === '/') { e.preventDefault(); setOp('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    current = current.length > 1 ? current.slice(0, -1) : '0';
    updateDisplay();
  }
});
