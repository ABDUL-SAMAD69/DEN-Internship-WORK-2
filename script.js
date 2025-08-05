let input = "";
let output = "";

function press(value) {
  input += value;
  document.getElementById("input").textContent = input;
}

function allClear() {
  input = "";
  output = "";
  document.getElementById("input").textContent = "";
  document.getElementById("output").textContent = "";
}

function clearLast() {
  input = input.slice(0, -1);
  document.getElementById("input").textContent = input;
}

function calculate() {
  try {
    let expression = input.replace(/×/g, '*').replace(/÷/g, '/');

    
    expression = expression.replace(/%/g, '/100');

    output = eval(expression);

    document.getElementById("output").textContent = output;
  } catch (err) {
    document.getElementById("output").textContent = "Error";
  }
}
