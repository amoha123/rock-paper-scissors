function getComputerChoice() {
    const randomNumber = Math.random();

    const hand = randomNumber < 1/3 ? 'rock' :
                 randomNumber < 2/3 ? 'paper' :
                 'scissors';

    return hand;
}

let playerScore = 0;
let computerScore = 0;


function playRound(playerChoice, computerChoice) {
    const resultDiv = document.getElementById('result');
    const scoreDiv = document.getElementById('score');
    playerChoice = playerChoice.toLowerCase();

    if (playerChoice === computerChoice) {
        const tieMessage = `It's a tie! You both chose ${playerChoice}.`;
        document.getElementById('result').textContent = tieMessage;
        return;
    }

    if (playerChoice === 'rock') {
        if (computerChoice === 'scissors') {
            resultDiv.textContent = 'You win! Rock beats Scissors.';
            playerScore++;
        } else {
            resultDiv.textContent = 'You lose! Paper beats Rock.';
            computerScore++;
        }
    } else if (playerChoice === 'paper') {
        if (computerChoice === 'rock') {
            resultDiv.textContent = 'You win! Paper beats Rock.';
            playerScore++;
        } else {
            resultDiv.textContent = 'You lose! Scissors beats Paper.';
            computerScore++;
        }
    } else if (playerChoice === 'scissors') {
        if (computerChoice === 'rock') {
            resultDiv.textContent = 'You lose! Rock beats Scissors.';
            computerScore++;
        } else {
            resultDiv.textContent = 'You win! Scissors beats Paper.';
            playerScore++;
        }
    }
    scoreDiv.textContent = `Player: ${playerScore} | Computer: ${computerScore}`;
    if (playerScore === 5) {
        resultDiv.textContent = 'You won 5 games first! You win!';
    }else if (computerScore === 5) {
        resultDiv.textContent = 'Computer won 5 games first! You lose!';
    }
}

function handleButtonClick(playerSelection) {
    const computerSelection = getComputerChoice();
    playRound(playerSelection, computerSelection);
}

const rockButton = document.getElementById('rock-btn');
const paperButton = document.getElementById('paper-btn');
const scissorsButton = document.getElementById('scissors-btn');

rockButton.addEventListener('click', () => handleButtonClick('rock'));
paperButton.addEventListener('click', () => handleButtonClick('paper'));
scissorsButton.addEventListener('click', () => handleButtonClick('scissors'));

