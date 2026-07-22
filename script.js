// Score tracking variables
let playerScore = 0;
let computerScore = 0;

// DOM Elements
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const roundResultEl = document.getElementById("round-result");
const winnerAnnouncementEl = document.getElementById("winner-announcement");

// Function to generate computer selection
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// Function to play a single round
function playRound(playerSelection, computerSelection) {
  if (playerScore >= 5 || computerScore >= 5) return; // Stop playing if game ended

  if (playerSelection === computerSelection) {
    roundResultEl.textContent = `It's a tie! Both chose ${playerSelection}.`;
  } else if (
    (playerSelection === "rock" && computerSelection === "scissors") ||
    (playerSelection === "paper" && computerSelection === "rock") ||
    (playerSelection === "scissors" && computerSelection === "paper")
  ) {
    playerScore++;
    playerScoreEl.textContent = playerScore;
    roundResultEl.textContent = `You win this round! ${playerSelection} beats ${computerSelection}.`;
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    roundResultEl.textContent = `You lose this round! ${computerSelection} beats ${playerSelection}.`;
  }

  checkWinner();
}

// Function to check for a overall winner (First to 5)
function checkWinner() {
  if (playerScore === 5) {
    winnerAnnouncementEl.textContent = "🎉 Congratulations! You won the game!";
    disableButtons();
  } else if (computerScore === 5) {
    winnerAnnouncementEl.textContent = "💻 Game Over! The computer won.";
    disableButtons();
  }
}

// Function to disable buttons when game ends
function disableButtons() {
  document.getElementById("rock").disabled = true;
  document.getElementById("paper").disabled = true;
  document.getElementById("scissors").disabled = true;
}

// Add Event Listeners to Buttons
document.getElementById("rock").addEventListener("click", () => playRound("rock", getComputerChoice()));
document.getElementById("paper").addEventListener("click", () => playRound("paper", getComputerChoice()));
document.getElementById("scissors").addEventListener("click", () => playRound("scissors", getComputerChoice()));