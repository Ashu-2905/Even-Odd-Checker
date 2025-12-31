// Root container
const app = document.getElementById("app");

// Create UI using JavaScript
const box = document.createElement("div");
box.className = "box";

const title = document.createElement("h2");
title.innerText = "Even / Odd Checker";

const input = document.createElement("input");
input.type = "number";
input.placeholder = "Enter a number";
input.autofocus = true;   // ⭐ FIX: allow manual typing

const button = document.createElement("button");
button.innerText = "Check";

const result = document.createElement("div");
result.className = "result";

// Append elements
box.appendChild(title);
box.appendChild(input);
box.appendChild(button);
box.appendChild(result);
app.appendChild(box);

// Focus input on load
window.onload = () => input.focus();

// Button click
button.addEventListener("click", checkNumber);

// Enter key support
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkNumber();
    }
});

// Main logic
function checkNumber() {
    const value = input.value.trim();

    if (value === "") {
        showResult("Please enter a number.");
        return;
    }

    const number = Number(value);

    if (!Number.isInteger(number)) {
        showResult("Please enter a valid integer.");
        return;
    }

    if (number % 2 === 0) {
        showResult(`${number} is an Even number `);
    } else {
        showResult(`${number} is an Odd number `);
    }
}

// Helper
function showResult(message) {
    result.innerText = message;
}

