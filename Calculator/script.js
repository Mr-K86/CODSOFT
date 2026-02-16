const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let lastResult = null;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (button.classList.contains("clear")) {
            clearScreen();
        } 
        else if (button.classList.contains("equal")) {
            calculateResult();
        } 
        else {
            appendValue(value);
        }
    });
});

function appendValue(value) {
    currentInput += value;
    screen.value = currentInput;
}

function clearScreen() {
    currentInput = "";
    screen.value = "";
}

function calculateResult() {
    try {
        // Prevent unsafe evaluation
        if (isValidExpression(currentInput)) {
            lastResult = eval(currentInput);
            screen.value = lastResult;
            currentInput = lastResult.toString();
        } else {
            screen.value = "Invalid Input";
        }
    } catch {
        screen.value = "Error";
    }
}

function isValidExpression(expression) {
    const validPattern = /^[0-9+\-*/.() ]+$/;
    return validPattern.test(expression);
}
