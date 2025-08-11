
let randomNumber = Math.floor(Math.random() * 100) + 1;
let lives = 7;
let prevGuesses = [];

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const livesDisplay = document.getElementById("lives");
const prevGuessesDisplay = document.getElementById("prevGuesses");

guessBtn.addEventListener("click", () => {
  const guess = Number(guessInput.value);

  
  if (!guess || guess < 1 || guess > 100) {
    showMessage("Please enter a number between 1 and 100.", "text-yellow-500");
    return;
  }

  
  prevGuesses.push(guess);
  prevGuessesDisplay.textContent = prevGuesses.join(", ");

  
  if (guess === randomNumber) {
    showMessage(`Correct! The number was ${randomNumber}`, "text-green-500");
    guessBtn.disabled = true;
  } else {
    lives--;
    livesDisplay.textContent = lives;

    if (lives === 0) {
      showMessage(`Game Over! The number was ${randomNumber}`, "text-red-500");
      guessBtn.disabled = true;
    } else if (guess < randomNumber) {
      showMessage("Too low! Try again.", "text-blue-500");
    } else {
      showMessage("Too high! Try again.", "text-purple-500");
    }
  }

  guessInput.value = "";
  guessInput.focus();
});

function showMessage(msg, colorClass) {
  message.textContent = msg;
  message.className = `mt-4 text-lg font-medium ${colorClass}`;
}

