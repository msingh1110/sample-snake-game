export const GRID_SIZE = 16;
export const INITIAL_DIRECTION = "right";
export const TICK_MS = 150;

const DIRECTION_VECTORS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

const OPPOSITE_DIRECTIONS = {
  up: "down",
  down: "up",
  left: "right",
  right: "left"
};

export function cellKey(cell) {
  return `${cell.x},${cell.y}`;
}

export function createInitialSnake() {
  return [
    { x: 2, y: 8 },
    { x: 1, y: 8 },
    { x: 0, y: 8 }
  ];
}

export function listEmptyCells(gridSize, snake) {
  const occupied = new Set(snake.map(cellKey));
  const cells = [];

  for (let y = 0; y < gridSize; y += 1) {
    for (let x = 0; x < gridSize; x += 1) {
      const cell = { x, y };

      if (!occupied.has(cellKey(cell))) {
        cells.push(cell);
      }
    }
  }

  return cells;
}

export function pickFoodPosition(gridSize, snake, rng = Math.random) {
  const emptyCells = listEmptyCells(gridSize, snake);

  if (emptyCells.length === 0) {
    return null;
  }

  const index = Math.floor(rng() * emptyCells.length);
  return emptyCells[index];
}

export function createGameState(options = {}) {
  const gridSize = options.gridSize ?? GRID_SIZE;
  const snake = options.snake ?? createInitialSnake();
  const direction = options.direction ?? INITIAL_DIRECTION;
  const score = options.score ?? 0;
  const food =
    options.food ?? pickFoodPosition(gridSize, snake, options.rng ?? Math.random);

  return {
    gridSize,
    snake,
    direction,
    nextDirection: null,
    food,
    score,
    isGameOver: false,
    isPaused: false
  };
}

export function queueDirection(state, direction) {
  if (!(direction in DIRECTION_VECTORS) || state.isGameOver) {
    return state;
  }

  const baseline = state.nextDirection ?? state.direction;

  if (direction === baseline || direction === OPPOSITE_DIRECTIONS[baseline]) {
    return state;
  }

  return {
    ...state,
    nextDirection: direction
  };
}

export function togglePause(state) {
  if (state.isGameOver) {
    return state;
  }

  return {
    ...state,
    isPaused: !state.isPaused
  };
}

export function stepGame(state, rng = Math.random) {
  if (state.isGameOver || state.isPaused) {
    return state;
  }

  const direction = state.nextDirection ?? state.direction;
  const movement = DIRECTION_VECTORS[direction];
  const head = state.snake[0];
  const nextHead = {
    x: head.x + movement.x,
    y: head.y + movement.y
  };
  const ateFood =
    state.food !== null &&
    nextHead.x === state.food.x &&
    nextHead.y === state.food.y;
  const nextSnake = [nextHead, ...state.snake];

  if (!ateFood) {
    nextSnake.pop();
  }

  const hitWall =
    nextHead.x < 0 ||
    nextHead.y < 0 ||
    nextHead.x >= state.gridSize ||
    nextHead.y >= state.gridSize;
  const body = nextSnake.slice(1);
  const hitSelf = body.some(
    (segment) => segment.x === nextHead.x && segment.y === nextHead.y
  );

  if (hitWall || hitSelf) {
    return {
      ...state,
      direction,
      nextDirection: null,
      isGameOver: true
    };
  }

  return {
    ...state,
    snake: nextSnake,
    direction,
    nextDirection: null,
    food: ateFood ? pickFoodPosition(state.gridSize, nextSnake, rng) : state.food,
    score: ateFood ? state.score + 1 : state.score
  };
}
