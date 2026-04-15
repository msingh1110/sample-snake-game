# Classic Snake

A small, dependency-free Snake game built as a static web app.

## Features

- Classic Snake loop with grid-based movement
- Food spawning and snake growth
- Score tracking
- Game-over, pause, and restart states
- Keyboard controls and simple on-screen controls for touch devices
- Pure game logic covered by basic tests

## Run locally

```bash
npm run dev
```

Then open [http://localhost:4173](http://localhost:4173).

## Test

```bash
npm test
```

## Files

- `index.html` bootstraps the app
- `styles.css` contains the minimal UI styling
- `src/main.js` handles rendering, controls, and the game loop
- `src/gameLogic.js` contains the deterministic game rules
- `test/gameLogic.test.js` covers core game logic

## Controls

- Arrow keys or `W`, `A`, `S`, `D` to move
- `Space` to pause or resume
- `Enter` to restart after game over
- On-screen buttons for touch/mobile play

## Manual verification

- Start the server and confirm the board renders at `http://localhost:4173`
- Move the snake with keyboard controls
- Confirm the on-screen buttons work on a narrow/mobile viewport
- Eat food and verify the score increases and the snake grows
- Hit a wall and verify the game ends
- Run into the snake body and verify the game ends
- Pause and resume the game with `Space` or the pause button
- Restart with the restart button or `Enter` after game over
