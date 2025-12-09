// script.js

document.addEventListener("DOMContentLoaded", () => {
  const display = document.querySelector(".display");
  const buttons = document.querySelectorAll(".buttons button");

  let expression = "";

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const value = button.textContent;

      switch (value) {
        case "C":
          expression = "";
          updateDisplay("0");
          break;

        case "←":
          expression = expression.slice(0, -1);
          updateDisplay(expression || "0");
          break;

        case "=":
          try {
            // Reemplaza coma por punto para evaluar correctamente
            const sanitized = expression.replace(/,/g, ".");
            const result = eval(sanitized);
            expression = result.toString().replace(/\./g, ","); // vuelve a mostrar con coma
            updateDisplay(expression);
          } catch {
            updateDisplay("Error");
            expression = "";
          }
          break;

        default:
          expression += value;
          updateDisplay(expression);
      }
    });
  });

  function updateDisplay(content) {
    display.textContent = content;
  }
});