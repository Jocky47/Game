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

// Main Game Function
function startGame() {
  const secretNumber = generateNumber(1, 20);
  let attempts = 0;
  let guessedCorrectly = false;

  console.log("🎮 Welcome to the Guessing Game!");
  console.log("Guess a number between 1 and 20");

  function askGuess() {
    rl.question("Enter your guess: ", (input) => {
      const userGuess = Number(input);
      attempts++;

      if (isNaN(userGuess)) {
        console.log("❌ Please enter a valid number!");
        return askGuess();
      }

      if (userGuess === secretNumber) {
        console.log(`🎉 Correct! The number was ${secretNumber}`);
        console.log(`You guessed it in ${attempts} attempts.`);
        guessedCorrectly = true;
        return rl.close();
      } 
      
      if (userGuess < secretNumber) {
        console.log("📉 Too low! Try again.");
      } else {
        console.log("📈 Too high! Try again.");
      }

      // Loop continues if not guessed correctly
      if (!guessedCorrectly) {
        askGuess();
      }
    });
  }

  askGuess();
}

// Start the game
startGame();