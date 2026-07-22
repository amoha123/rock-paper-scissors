function getComputerChoice() {
    const randomNumber = Math.random();

    const hand = randomNumber < 1/3 ? 'rock' :
                 randomNumber < 2/3 ? 'paper' :
                 'scissors';

    return hand;
}

function getHumanChoice() {
    const choice = prompt('Enter your choice (rock, paper, or scissors):').toLowerCase();
    return choice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();

        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
            return;
        }

        if (humanChoice === 'rock') {
            if (computerChoice === 'scissors') {
                console.log('You win! Rock beats Scissors');
                humanScore++;
            } else {
                console.log('You lose! Paper beats Rock');
                computerScore++;
            }
        } else if (humanChoice === 'paper') {
            if (computerChoice === 'rock') {
                console.log('You win! Paper beats Rock');
                humanScore++;
            } else {
                console.log('You lose! Scissors beats Paper');
                computerScore++;
            }
        } else if (humanChoice === 'scissors') {
            if (computerChoice === 'rock') {
                console.log('You lose! Rock beats Scissors');
                computerScore++;
            } else {
                console.log('You win! Scissors beats Paper');
                humanScore++;
            }
        }
    }

    // Round 1
    playRound(getHumanChoice(), getComputerChoice());
    // Round 2
    playRound(getHumanChoice(), getComputerChoice());
    // Round 3
    playRound(getHumanChoice(), getComputerChoice());
    // Round 4
    playRound(getHumanChoice(), getComputerChoice());
    // Round 5
    playRound(getHumanChoice(), getComputerChoice());

    console.log(`Final score - You: ${humanScore}, Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log('You won the game!');
    } else if (computerScore > humanScore) {
        console.log('You lost the game!');
    } else {
        console.log("It's a tie game!");
    }
}

playGame();