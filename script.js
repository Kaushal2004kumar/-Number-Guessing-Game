let randomNumber = Math.floor(Math.random() * 100) + 1;

console.log("Random Number:", randomNumber);

const input = document.getElementById("input");
const checkBtn = document.getElementById("checkBtn");
const restartBtn = document.getElementById("restartBtn");

const message = document.getElementById("message");
const attempt = document.getElementById("attempt");
const history = document.getElementById("history");

const container = document.getElementById("container");
const congratulation = document.getElementById("congratulation");

let attempts = 0;
let celebrationTimer;


// ==================================================
// CHECK GUESS FUNCTION
// ==================================================

function checkGuess() {

    const userGuess = Number(input.value);

    // Validation
    if (
        isNaN(userGuess) ||
        userGuess < 1 ||
        userGuess > 100
    ) {
        message.textContent =
            "Please enter a number between 1 and 100";

        input.focus();

        return;
    }

    attempts++;

    attempt.textContent = attempts;


    // ==================================================
    // CORRECT GUESS
    // ==================================================

    if (userGuess === randomNumber) {

        console.log("Correct 🎉");

        message.textContent = "Correct! 🎉";

        container.classList.add("success");

        message.classList.add("success");

        input.classList.add("success-input");

        checkBtn.disabled = true;

        history.textContent += userGuess + " ";

        // Show congratulations popup
        congratulation.classList.add("show");

        // Start confetti
        createConfetti();

        // Hide popup after 10 seconds
        clearTimeout(celebrationTimer);

        celebrationTimer = setTimeout(() => {

            congratulation.classList.remove("show");

            document
                .querySelectorAll(".confetti")
                .forEach(item => item.remove());

        }, 10000);

        return;
    }


    // ==================================================
    // TOO HIGH
    // ==================================================

    if (userGuess > randomNumber) {

        message.textContent = "Too High 📈";

    }


    // ==================================================
    // TOO LOW
    // ==================================================

    else {

        message.textContent = "Too Low 📉";
    }


    history.textContent += userGuess + " ";

    input.value = "";

    input.focus();
}


// ==================================================
// RESTART FUNCTION
// ==================================================

function restartGame() {

    randomNumber =
        Math.floor(Math.random() * 100) + 1;

    console.log("New Random Number:", randomNumber);

    attempts = 0;

    attempt.textContent = 0;

    history.textContent = "";

    message.textContent = "Start Guessing...";

    input.value = "";

    checkBtn.disabled = false;

    container.classList.remove("success");

    message.classList.remove("success");

    input.classList.remove("success-input");

    congratulation.classList.remove("show");

    clearTimeout(celebrationTimer);

    document
        .querySelectorAll(".confetti")
        .forEach(item => item.remove());

    input.focus();
}


// ==================================================
// CLICK EVENTS
// ==================================================

checkBtn.addEventListener("click", checkGuess);

restartBtn.addEventListener("click", restartGame);


// ==================================================
// KEYDOWN FUNCTIONALITY
// ==================================================

document.addEventListener("keydown", (event) => {

    // ENTER → Check
    if (event.key === "Enter") {

        checkGuess();
    }


    // ESCAPE → Clear input
    else if (event.key === "Escape") {

        input.value = "";

        input.focus();

        message.textContent = "Input cleared ✨";
    }


    // R → Restart
    else if (event.key.toLowerCase() === "r") {

        restartGame();
    }


    // C → Clear input
    else if (event.key.toLowerCase() === "c") {

        input.value = "";

        input.focus();

        message.textContent = "Input cleared ✨";
    }


    // Arrow Up → Increase number
    else if (event.key === "ArrowUp") {

        event.preventDefault();

        let value = Number(input.value) || 0;

        if (value < 100) {

            input.value = value + 1;
        }
    }


    // Arrow Down → Decrease number
    else if (event.key === "ArrowDown") {

        event.preventDefault();

        let value = Number(input.value) || 1;

        if (value > 1) {

            input.value = value - 1;
        }
    }

});


// ==================================================
// KEYPRESS FUNCTIONALITY
// ==================================================

// This is kept separate from keydown.
// It does NOT perform the same actions.

document.addEventListener("keypress", (event) => {

    console.log(
        "Key pressed:",
        event.key
    );

});


// ==================================================
// CONFETTI FUNCTION
// ==================================================

function createConfetti() {

    const colors = [
        "#4f46e5",
        "#06b6d4",
        "#10b981",
        "#f59e0b",
        "#ef4444",
        "#8b5cf6"
    ];


    for (let i = 0; i < 80; i++) {

        const confetti =
            document.createElement("div");

        confetti.classList.add("confetti");


        // Random position
        confetti.style.left =
            Math.random() * 100 + "vw";


        // Random color
        confetti.style.backgroundColor =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];


        // Random size
        confetti.style.width =
            Math.random() * 8 + 5 + "px";

        confetti.style.height =
            Math.random() * 8 + 5 + "px";


        // Random animation speed
        confetti.style.animationDuration =
            Math.random() * 2 + 2 + "s";


        // Random animation delay
        confetti.style.animationDelay =
            Math.random() * 0.5 + "s";


        document.body.appendChild(confetti);


        setTimeout(() => {

            confetti.remove();

        }, 4500);
    }
}