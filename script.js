let randomNumber = Math.floor(Math.random() * 100) + 1;

const guesses = document.querySelector(".guesses");
const lastResult = document.querySelector(".lastResult");
const lowOrHi = document.querySelector(".lowOrHi");

const guessField = document.querySelector(".guessField");
const guessSubmit = document.querySelector(".guessSubmit");

let guessCount = 1;
let resetButton;

function checkGuess(){
  const userGuess = Number(guessField.value);

  if(userGuess < 1 || userGuess > 100){
    lastResult.textContent = "You should enter a number between 1 and 100";
    lastResult.style.backgroundColor = "gold";
    lowOrHi.textContent = "";
    guessField.value = "";
    guessField.focus();
    return;
  }

  if (guessCount === 1){
    guesses.textContent = "Previous guesses: ";
  }

  guesses.textContent += `${userGuess} `;

  if (userGuess === randomNumber){
    lastResult.textContent = "You got it";
    lastResult.style.backgroundColor = "green";
    lowOrHi.textContent = "";
    setGameOver();
  } else if(guessCount === 10){
    lastResult.textContent = "Game over!!!";
    lowOrHi.textContent = "";
    setGameOver();
  } else{
    lastResult.textContent = "Wrong";
    lastResult.style.backgroundColor = "red";
    if(userGuess < randomNumber){
      lowOrHi.textContent = "low";
    } else{
      lowOrHi.textContent = "high";
    }
  }
  guessCount++;
  guessField.value = "";
  guessField.focus();
}

guessSubmit.addEventListener("click", checkGuess);

function setGameOver(){
  guessField.disabled = true;
  guessSubmit.disabled = true;
  resetButton = document.createElement("button");
  resetButton.textContent = "reset";
  document.body.append(resetButton);
  resetButton.addEventListener("click", resetGame);
  resetButton.focus();
}

function resetGame(){
  guessField.disabled = false;
  guessSubmit.disabled = false;
  const resultParas = document.querySelectorAll(".resultParas p");
  for (const resultPara of resultParas){
    resultPara.textContent = "";
  }
  lastResult.style.backgroundColor = "";
  resetButton.remove();
  guessCount = 1;
  randomNumber = Math.floor(Math.random() * 100) + 1;
}

function checkguessFieldKeydown(event){
  if (event.key === "Enter"){
    checkGuess();
  }
}

guessField.addEventListener("keydown", checkguessFieldKeydown);
