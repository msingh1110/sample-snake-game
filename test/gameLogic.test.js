import test from "node:test";
import assert from "node:assert/strict";

import {
  createGameState,
  pickFoodPosition,
  queueDirection,
  stepGame
} from "../src/gameLogic.js";

test("moves one cell in the current direction", () => {
  const state = createGameState({
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 }
    ],
    food: { x: 10, y: 10 }
  });

  const next = stepGame(state);

  assert.deepEqual(next.snake, [
    { x: 4, y: 3 },
    { x: 3, y: 3 },
    { x: 2, y: 3 }
  ]);
  assert.equal(next.score, 0);
});

test("grows and increases score when food is eaten", () => {
  const state = createGameState({
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 }
    ],
    food: { x: 4, y: 3 }
  });

  const next = stepGame(state, () => 0);

  assert.equal(next.score, 1);
  assert.equal(next.snake.length, 4);
  assert.deepEqual(next.snake[0], { x: 4, y: 3 });
  assert.notDeepEqual(next.food, { x: 4, y: 3 });
});

test("detects wall collisions", () => {
  const state = createGameState({
    snake: [
      { x: 15, y: 3 },
      { x: 14, y: 3 },
      { x: 13, y: 3 }
    ],
    food: { x: 0, y: 0 }
  });

  const next = stepGame(state);

  assert.equal(next.isGameOver, true);
});

test("detects self collisions", () => {
  const state = createGameState({
    direction: "left",
    snake: [
      { x: 2, y: 2 },
      { x: 2, y: 3 },
      { x: 1, y: 3 },
      { x: 1, y: 2 },
      { x: 1, y: 1 },
      { x: 2, y: 1 }
    ],
    food: { x: 0, y: 0 }
  });

  const next = stepGame(state);

  assert.equal(next.isGameOver, true);
});

test("food placement avoids occupied cells", () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 }
  ];
  const food = pickFoodPosition(3, snake, () => 0);

  assert.deepEqual(food, { x: 0, y: 1 });
});

test("ignores reversing into the snake body", () => {
  const state = createGameState({
    direction: "right",
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 }
    ],
    food: { x: 10, y: 10 }
  });

  const next = queueDirection(state, "left");

  assert.equal(next.direction, "right");
  assert.equal(next.nextDirection, null);
});
