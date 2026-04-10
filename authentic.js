const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Random number generator
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Game function
function startGame() {
  let playerHealth = 100;
  let enemyHealth = 100;
  let score = 0;

  console.clear();
  console.log("🚀 WELCOME TO SPACE BATTLE 🚀");
  console.log("Defeat the alien enemy!\n");

  function gameLoop() {
    if (playerHealth <= 0) {
      console.log("\n💀 You were defeated!");
      return playAgain();
    }

    if (enemyHealth <= 0) {
      console.log("\n🎉 You defeated the alien!");
      score += 50;
      console.log("🏆 Score:", score);
      return playAgain();
    }

    console.log("\n==============================");
    console.log(`❤️ Your Health: ${playerHealth}`);
    console.log(`👾 Enemy Health: ${enemyHealth}`);
    console.log("==============================");

    console.log("\nChoose an action:");
    console.log("1. Attack");
    console.log("2. Heal");

    rl.question("Enter choice (1 or 2): ", (choice) => {

      if (choice === "1") {
        const damage = randomNumber(10, 25);
        enemyHealth -= damage;
        console.log(`\n🔥 You attacked and dealt ${damage} damage!`);
      } 
      
      else if (choice === "2") {
        const heal = randomNumber(10, 20);
        playerHealth += heal;
        if (playerHealth > 100) playerHealth = 100;
        console.log(`\n💚 You healed ${heal} health!`);
      } 
      
      else {
        console.log("❌ Invalid choice!");
        return gameLoop();
      }

      // Enemy attacks back if alive
      if (enemyHealth > 0) {
        const enemyDamage = randomNumber(5, 20);
        playerHealth -= enemyDamage;
        console.log(`👾 Enemy attacked and dealt ${enemyDamage} damage!`);
      }

      gameLoop(); // loop continues
    });
  }

  gameLoop();
}

// Play again function
function playAgain() {
  rl.question("\n🔁 Play again? (yes/no): ", (answer) => {
    if (answer.toLowerCase() === "yes") {
      startGame();
    } else {
      console.log("\n👋 Thanks for playing Space Battle!");
      rl.close();
    }
  });
}

startGame();