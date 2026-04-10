const readline = require("readline");

// Create terminal interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Word list
const words = ["javascript", "school", "computer", "terminal", "developer"];

// Function to generate random word
function generateWord() {
  return words[Math.floor(Math.random() * words.length)];
}

// Function to display current word progress
function displayWord(secretWord, guessedLetters) {
  let result = "";

  for (let letter of secretWord) {
    if (guessedLetters.includes(letter)) {
      result += letter + " ";
    } else {
      result += "_ ";
    }
  }a

  return result.trim();
}

// Main game function
function startGame() {
  const secretWord = generateWord();
  let guessedLetters = [];
  let wrongGuesses = 0;
  const maxWrong = 6;

  console.log("🎮 Welcome to Hangman!");
  console.log("Guess one letter at a time.");
  console.log("You have 6 wrong attempts.\n");

  function gameLoop() {
    console.log("\nWord:", displayWord(secretWord, guessedLetters));
    console.log("Wrong guesses left:", maxWrong - wrongGuesses);
    console.log("Guessed letters:", guessedLetters.join(", "));

    rl.question("Enter a letter: ", (input) => {
      const guess = input.toLowerCase();

      // Validation
      if (!/^[a-z]$/.test(guess)) {
        console.log("❌ Enter only ONE letter.");
        return gameLoop();
      }

      if (guessedLetters.includes(guess)) {
        console.log("⚠️ You already guessed that letter.");
        return gameLoop();
      }

      guessedLetters.push(guess);

      if (secretWord.includes(guess)) {
        console.log("✅ Correct guess!");
      } else {
        wrongGuesses++;
        console.log("❌ Wrong guess!");
      }

      // Check win
      if (!displayWord(secretWord, guessedLetters).includes("_")) {
        console.log("\n🎉 Congratulations! You guessed the word:", secretWord);
        return rl.close();
      }

      // Check lose
      if (wrongGuesses >= maxWrong) {
        console.log("\n💀 Game Over! The word was:", secretWord);
        return rl.close();
      }

      // Loop continues
      gameLoop();
    });
  }

  gameLoop();
}

// Start the game
startGame();