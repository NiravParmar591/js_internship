const prompt = require("prompt-sync")();

const number = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

while (true) {
    const guess = Number(prompt("Guess the number: "));

    if (isNaN(guess) || guess < 0 || guess > 100) {
        console.log("Guess a number between 0 to 100");
        continue;
    }

    attempts++;

    if (guess > number) {
        console.log("Guess is high");
    }
    else if (guess < number) {
        console.log("Guess is low");
    }
    else {
        console.log("\nGame Over! The correct number was: " + number);
        console.log("Attempts: " + attempts);
        break;
    }
}