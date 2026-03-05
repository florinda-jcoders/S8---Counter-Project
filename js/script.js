let count = 0;
const btnIncrease = document.getElementById("btn-increase");
const btnDecrease = document.getElementById("btn-decrease");
const btnIncreaseTen = document.getElementById("btn-increase-ten");
const btnDecreaseTen = document.getElementById("btn-decrease-ten");
const labelNumber = document.querySelector(".number");
const resetBtn = document.getElementById("btn-reset");

function countUp() {
  count += 1;
  labelNumber.textContent = count;
}

function countDown() {
  count -= 1;
  labelNumber.textContent = count;
}

function reset() {
  count = 0;
  labelNumber.textContent = count;
}

btnIncrease.addEventListener("click", countUp);
btnDecrease.addEventListener("click", countDown);
resetBtn.addEventListener("click", reset);

const firstDiceImage = document.querySelector(".firstDice");
const secondDiceImage = document.querySelector(".secondDice");

const firstContainer = document.querySelector(".firstContainer");
const secondContainer = document.querySelector(".secondContainer");

const rollButton = document.getElementById("btn-roll");

function changeImages() {
  const firstRandomNumber = Math.floor(Math.random() * 6) + 1;
  const secondRandomNumber = Math.floor(Math.random() * 6) + 1;
  firstDiceImage.src = `assets/${firstRandomNumber}.png`;
  secondDiceImage.src = `assets/${secondRandomNumber}.png`;
  if (firstRandomNumber > secondRandomNumber) {
    firstContainer.style.backgroundColor = "green";
    secondContainer.style.backgroundColor = "red";
  } else if (firstRandomNumber < secondRandomNumber) {
    firstContainer.style.backgroundColor = "red";
    secondContainer.style.backgroundColor = "green";
  } else {
    firstContainer.style.backgroundColor = "yellow";
    secondContainer.style.backgroundColor = "yellow";
  }
}

rollButton.addEventListener("click", changeImages);
