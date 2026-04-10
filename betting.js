const readline = require("readline");

// Create terminal interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to generate random number
function generateNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Main game function
function startGame() {
  let balance = 100; // Starting money
  console.log("🎰 Welcome to the Betting Guessing Game!");
  console.log("You start with $100.");
  console.log("Guess the correct number (1 - 10) to win your bet.\n");

  function gameLoop() {
    if (balance <= 0) {
      console.log("💸 You have no money left. Game Over!");
      return rl.close();
    }

    console.log(`💰 Current Balance: $${balance}`);

    rl.question("Enter your bet amount: $", (betInput) => {
      const bet = Number(betInput);

      // Validate bet
      if (isNaN(bet) || bet <= 0 || bet > balance) {
        console.log("❌ Invalid bet amount!");
        return gameLoop();
      }

      rl.question("Guess a number between 1 and 10: ", (guessInput) => {
        const guess = Number(guessInput);
        const secretNumber = generateNumber(1, 10);

        // Validate guess
        if (isNaN(guess) || guess < 1 || guess > 10) {
          console.log("❌ Invalid number!");
          return gameLoop();
        }

        console.log(`🎯 Secret Number was: ${secretNumber}`);

        if (guess === secretNumber) {
          balance += bet;
          console.log(`🎉 You won $${bet}!`);
        } else {
          balance -= bet;
          console.log(`❌ You lost $${bet}.`);
        }

        console.log(`💰 New Balance: $${balance}\n`);

        // Continue loop
        rl.question("Play again? (yes/no): ", (answer) => {
          if (answer.toLowerCase() === "yes") {
            gameLoop(); // loop continues
          } else {
            console.log("👋 Thanks for playing!");
            console.log(`Final Balance: $${balance}`);
            rl.close();
          }
        });
      });
    });
  }

  gameLoop();
}

// Start game
startGame();