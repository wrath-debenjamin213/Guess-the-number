// Generate random number between 10-50
let randomNumber = Math.floor(Math.random() * 41) + 10;

// Get DOM elements
const userGuess = document.querySelector('#userGuess');
const submit = document.querySelector('#submit');
const allGuesses = document.querySelector('#allGuesses');
const remainingGuesses = document.querySelector('#remainingGuesses');
const resultPara = document.querySelector('#resultPara');

const para = document.createElement('p');

// Game state variables
const allGuessArray = [];
let totalGuesses = 0;
let beginGame = true;

// Start game
if(beginGame) {
    submit.addEventListener('click', function(event) {
        event.preventDefault();
        const userGuessValue = parseInt(userGuess.value);
        validateNumber(userGuessValue);
    });
}

function validateNumber(number) {
    if(isNaN(number)) {
        resultPara.innerHTML = `Please enter a valid number!`;
    }
    else if(number < 10) {
        resultPara.innerHTML = `Please enter a number greater than 10!`;
    }
    else if(number > 50) {
        resultPara.innerHTML = `Please enter a number lesser than 50!`;
    }
    else {
        if(totalGuesses === 4) {  // After 5 guesses (0-4)
            displayGuessStatus(number);
            checkNumber(number);
            resultPara.textContent = `Game over, the random number was ${randomNumber}`;
            endGame();
        } else {
            displayGuessStatus(number);
            checkNumber(number);
        }
    }
}

function checkNumber(number) {
    if(number === randomNumber) {
        resultPara.innerHTML = `Correct Guess, you got it right!`;
        endGame();
    }
    else if(number < randomNumber) {
        resultPara.innerHTML = `Number is too low!`;
    }
    else {
        resultPara.innerHTML = `Number is too high!`;
    }
}

function displayGuessStatus(guess) {
    allGuessArray.push(guess);
    allGuesses.innerHTML += `${guess} `;
    remainingGuesses.innerHTML = `${5 - totalGuesses - 1}`;
    totalGuesses += 1;
    userGuess.value = '';
}

function endGame() {
    userGuess.value = '';
    submit.setAttribute('disabled', '');
    userGuess.setAttribute('disabled', '');
    para.innerHTML = `<button id="new_game">NEW GAME</button>`;
    document.body.append(para);
    beginGame = false;
    newGame();
}

function newGame() {
    const button = document.querySelector('#new_game');
    button.addEventListener('click', function(e) {
        randomNumber = Math.floor(Math.random() * 41) + 10;
        totalGuesses = 0;
        allGuesses.innerHTML = ``;
        remainingGuesses.innerHTML = `5`;
        userGuess.removeAttribute('disabled');
        submit.removeAttribute('disabled');
        para.remove();
        resultPara.textContent = '';
        beginGame = true;
        allGuessArray.length = 0;
    });
}