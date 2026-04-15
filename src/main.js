import {
  GRID_SIZE,
  TICK_MS,
  createGameState,
  queueDirection,
  stepGame,
  togglePause
} from "./gameLogic.js";

const boardElement = document.querySelector("#board");
const scoreElement = document.querySelector("#score");
const statusElement = document.querySelector("#status");
const pauseButton = document.querySelector("#pause-button");
const restartButton = document.querySelector("#restart-button");
const directionButtons = document.querySelectorAll("[data-direction]");

let state = createGameState();

function findSegment(index, x, y) {
  const segment = state.snake[index];
  return segment && segment.x === x && segment.y === y;
}

function applySnakeShape(cell, x, y, snakeIndex) {
  const hasTop = findSegment(snakeIndex - 1, x, y - 1) || findSegment(snakeIndex + 1, x, y - 1);
  const hasRight =
    findSegment(snakeIndex - 1, x + 1, y) || findSegment(snakeIndex + 1, x + 1, y);
  const hasBottom =
    findSegment(snakeIndex - 1, x, y + 1) || findSegment(snakeIndex + 1, x, y + 1);
  const hasLeft =
    findSegment(snakeIndex - 1, x - 1, y) || findSegment(snakeIndex + 1, x - 1, y);

  cell.classList.toggle("cell--connect-top", Boolean(hasTop));
  cell.classList.toggle("cell--connect-right", Boolean(hasRight));
  cell.classList.toggle("cell--connect-bottom", Boolean(hasBottom));
  cell.classList.toggle("cell--connect-left", Boolean(hasLeft));
}

function renderBoard() {
  const snakeCells = new Map(
    state.snake.map((segment, index) => [`${segment.x},${segment.y}`, index])
  );

  boardElement.replaceChildren();

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const cell = document.createElement("div");
      const key = `${x},${y}`;
      const snakeIndex = snakeCells.get(key);

      cell.className = "cell";

      if (snakeIndex !== undefined) {
        cell.classList.add("cell--snake");
        applySnakeShape(cell, x, y, snakeIndex);

        if (snakeIndex === 0) {
          cell.classList.add("cell--head");
        }
      }

      if (state.food && state.food.x === x && state.food.y === y) {
        cell.classList.add("cell--food");
      }

      cell.setAttribute("role", "gridcell");
      boardElement.append(cell);
    }
  }
}

function renderStatus() {
  scoreElement.textContent = String(state.score);

  if (state.isGameOver) {
    statusElement.textContent = "Game over";
    pauseButton.disabled = true;
    pauseButton.textContent = "Pause";
    return;
  }

  pauseButton.disabled = false;
  pauseButton.textContent = state.isPaused ? "Resume" : "Pause";
  statusElement.textContent = state.isPaused ? "Paused" : "Running";
}

function render() {
  renderBoard();
  renderStatus();
}

function restartGame() {
  state = createGameState();
  render();
}

function updateGame() {
  state = stepGame(state);
  render();
}

function handleDirection(direction) {
  state = queueDirection(state, direction);
}

document.addEventListener("keydown", (event) => {
  const keyMap = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    w: "up",
    a: "left",
    s: "down",
    d: "right",
    W: "up",
    A: "left",
    S: "down",
    D: "right"
  };

  if (event.key in keyMap) {
    event.preventDefault();
    handleDirection(keyMap[event.key]);
    return;
  }

  if (event.key === " ") {
    event.preventDefault();
    state = togglePause(state);
    render();
    return;
  }

  if (event.key === "Enter" && state.isGameOver) {
    restartGame();
  }
});

pauseButton.addEventListener("click", () => {
  state = togglePause(state);
  render();
});

restartButton.addEventListener("click", restartGame);

for (const button of directionButtons) {
  button.addEventListener("click", () => {
    handleDirection(button.dataset.direction);
  });
}

window.setInterval(updateGame, TICK_MS);
render();
