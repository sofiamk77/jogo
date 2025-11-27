// ---------- HISTÓRICO DE CÁLCULOS ----------
const historyBox = document.createElement("div");
historyBox.className = "history";
document.body.appendChild(historyBox);

let history = [];

function updateHistoryDisplay() {
  historyBox.innerHTML = "<h3>Histórico</h3>";

  history.slice().reverse().forEach((item, index) => {
    const p = document.createElement("p");
    p.textContent = item;
    p.className = "history-item";

    // Clicar no item para reutilizar o cálculo
    p.onclick = () => {
      document.getElementById("display").value = item.split(" = ")[1];
    };

    historyBox.appendChild(p);
  });
}

// ---------- FUNÇÕES DA CALCULADORA ----------
function appendToDisplay(value) {
  document.getElementById("display").value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculateResult() {
  const display = document.getElementById("display");
  let expression = display.value.replace(/\^/g, "**");

  try {
    let result = eval(expression);
    history.push(`${display.value} = ${result}`);
    updateHistoryDisplay();
    display.value = result;
  } catch {
    display.value = "Erro";
  }
}

function calculateSquareRoot() {
  const display = document.getElementById("display");
  const value = parseFloat(display.value);

  if (isNaN(value)) {
    display.value = "Erro";
    return;
  }

  const result = Math.sqrt(value);
  history.push(`√(${value}) = ${result}`);
  updateHistoryDisplay();

  display.value = result;
}

// ---------- SUPORTE AO TECLADO ----------
document.addEventListener("keydown", (event) => {
  const key = event.key;
  const display = document.getElementById("display");

  if (!isNaN(key)) {
    appendToDisplay(key);
  }

  if (["+", "-", "*", "/", ".", "^"].includes(key)) {
    appendToDisplay(key);
  }

  if (key === "Enter") {
    calculateResult();
  }

  if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }

  if (key === "Delete") {
    clearDisplay();
  }
});
