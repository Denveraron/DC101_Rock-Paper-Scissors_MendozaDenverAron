const choices = ['rock', 'paper', 'scissors'];
let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

const buttons = document.querySelectorAll('.choice-btn');
const instruction = document.querySelector('.instruction');
const choicesContainer = document.querySelector('.choices');
const resultArea = document.querySelector('.result-area');
const resultMessage = document.getElementById('result-message');
const playerImg = document.getElementById('player-choice-img');
const computerImg = document.getElementById('computer-choice-img');
const pScore = document.getElementById('player-score');
const cScore = document.getElementById('computer-score');
const dScore = document.getElementById('draw-score');
const resetBtn = document.getElementById('reset-btn');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        playRound(btn.dataset.choice);
    });
});

resetBtn.addEventListener('click', resetGame);

function playRound(playerChoice) {
    const computer = choices[Math.floor(Math.random() * choices.length)];

    playerImg.src = `./assets/${playerChoice}.png`;
    computerImg.src = `./assets/${computer}.png`;

    let result = '';

    if (playerChoice === computer) {
        result = "It's a Draw!";
        drawScore++;
    } else if (
        (playerChoice === 'rock' && computer === 'scissors') ||
        (playerChoice === 'paper' && computer === 'rock') ||
        (playerChoice === 'scissors' && computer === 'paper')
    ) {
        result = 'You Win!';
        playerScore++;
    } else {
        result = 'Computer Wins!';
        computerScore++;
    }

    pScore.textContent = playerScore;
    cScore.textContent = computerScore;
    dScore.textContent = drawScore;
    resultMessage.textContent = result;

    choicesContainer.style.display = 'none';
    instruction.style.display = 'none';
    resultArea.classList.remove('hidden');
}

function resetGame() {
    resultArea.classList.add('hidden');
    choicesContainer.style.display = 'flex';
    instruction.style.display = 'block';
}
