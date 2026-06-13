let playerScore = 0;
let computerScore = 0;
const WIN_SCORE = 5;

const playerScoreSpan = document.getElementById('player-score');
const computerScoreSpan = document.getElementById('computer-score');
const resultMessage = document.getElementById('result-message');
const playerChoiceDiv = document.getElementById('player-choice');
const computerChoiceDiv = document.getElementById('computer-choice');

const choices = ['rock', 'paper', 'scissors'];
const choiceEmojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function setChoiceDisplay(element, choice) {
    if (!choice) {
        element.textContent = '—';
        return;
    }
    element.innerHTML = `<span class="big-icon">${choiceEmojis[choice]}</span>`;
}

function disableChoices(disabled) {
    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.disabled = disabled;
        if (disabled) btn.classList.remove('selected');
    });
}

function showWinnerIfAny() {
    if (playerScore >= WIN_SCORE) {
        resultMessage.textContent = `You won the match ${playerScore} — ${computerScore}!`;
        disableChoices(true);
        return true;
    }
    if (computerScore >= WIN_SCORE) {
        resultMessage.textContent = `Computer won the match ${computerScore} — ${playerScore}.`;
        disableChoices(true);
        return true;
    }
    return false;
}

function playRound(playerSelection) {
    if (showWinnerIfAny()) return;

    const computerSelection = getComputerChoice();

    // update displays
    setChoiceDisplay(playerChoiceDiv, playerSelection);
    setChoiceDisplay(computerChoiceDiv, computerSelection);

    let result = '';
    if (playerSelection === computerSelection) {
        result = "It's a tie!";
    } else if ((playerSelection === 'rock' && computerSelection === 'scissors') ||
               (playerSelection === 'paper' && computerSelection === 'rock') ||
               (playerSelection === 'scissors' && computerSelection === 'paper')) {
        playerScore++;
        result = `You win this round — ${playerSelection} beats ${computerSelection}.`;
    } else {
        computerScore++;
        result = `You lose this round — ${computerSelection} beats ${playerSelection}.`;
    }

    playerScoreSpan.textContent = `Player: ${playerScore}`;
    computerScoreSpan.textContent = `Computer: ${computerScore}`;
    resultMessage.textContent = result;

    showWinnerIfAny();
}

// Attach handlers
document.getElementById('rock').addEventListener('click', (e) => {
    document.querySelectorAll('.choice-btn').forEach(b=>b.classList.remove('selected'));
    e.currentTarget.classList.add('selected');
    playRound('rock');
});
document.getElementById('paper').addEventListener('click', (e) => {
    document.querySelectorAll('.choice-btn').forEach(b=>b.classList.remove('selected'));
    e.currentTarget.classList.add('selected');
    playRound('paper');
});
document.getElementById('scissors').addEventListener('click', (e) => {
    document.querySelectorAll('.choice-btn').forEach(b=>b.classList.remove('selected'));
    e.currentTarget.classList.add('selected');
    playRound('scissors');
});

document.getElementById('reset').addEventListener('click', () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreSpan.textContent = `Player: ${playerScore}`;
    computerScoreSpan.textContent = `Computer: ${computerScore}`;
    resultMessage.textContent = 'Make your move!';
    setChoiceDisplay(playerChoiceDiv, null);
    setChoiceDisplay(computerChoiceDiv, null);
    disableChoices(false);
});

// initialize displays
setChoiceDisplay(playerChoiceDiv, null);
setChoiceDisplay(computerChoiceDiv, null);
