const inputDp = document.querySelector(".Js-cal-input");
const result = document.querySelector(".Js-display");
const buttons = document.querySelectorAll(".Js-btn");
const equalsBtn = document.querySelector('[data-action="equals"]');

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.dataset.action === "clear") {
      inputDp.value = "";
      result.textContent = "Answer";
      return;
    }

    inputDp.value += value;
  });
});

equalsBtn.addEventListener("click", () => {
  const expression = inputDp.value;

  if (expression === "") {
    console.log("No expression to calculate");
    return;
  }

  try {
    const cleanExpression = expression.replace(/×/g, "*").replace(/÷/g, "/");

    const answer = eval(cleanExpression);
    console.log(`${expression} = ${answer}`);
    result.textContent = `${answer}`;
  } catch (error) {
    console.log("Invalid expression");
    result.textContent = "Error: Invalid expression";
  }
});
