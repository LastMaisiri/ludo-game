const board = document.getElementById("board");

for (let i = 0; i < 10; i++) {
  const cell = document.createElement("div");
  cell.className = "cell";
  board.appendChild(cell);
}
const cells = document.querySelectorAll(".cell");

let playerPosition = 0;

const token = document.createElement("div");
token.className = "token";

cells[playerPosition].appendChild(token);

const rollBtn = document.getElementById("rollBtn");
const diceResult = document.getElementById("diceResult");

rollBtn.addEventListener("click", rollDice);

function rollDice() {
  const dice = Math.floor(Math.random() * 6) + 1;
  diceResult.innerText = "Dice: " + dice;
  movePlayer(dice);
}
function movePlayer(dice) {
  cells[playerPosition].removeChild(token);

  playerPosition += dice;

  if (playerPosition >= cells.length) {
    alert("🎉 You Win!");
    playerPosition = 0;
  }

  cells[playerPosition].appendChild(token);
}
