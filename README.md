# Tic Tac Toe Game

## Project Overview

This is a Tic Tac Toe game built using HTML, CSS, and JavaScript. The project focuses on practicing JavaScript concepts such as factory functions, closures, arrays, DOM manipulation, and event listeners.

The game uses a 3 × 3 board where two players take turns placing their marks (X and O).

## Current Features

- A game board containing nine cells.
- Two player objects with names and markers.
- Players can place their marks by clicking on the board.
- Players take turns between X and O.
- The game checks for winning combinations.
- The game detects when all cells are filled (draw detection).
- The game prevents players from placing marks in occupied cells.
- The game stops accepting moves after a winner or draw is detected.

## JavaScript Concepts Practiced

### 1. Factory Functions

Used factory functions to create:
- `gameBoard()` – manages the game board.
- `Player()` – creates player objects.
- `gameController()` – manages the game rules and turns.

### 2. Closures

The `gameBoard()` factory keeps the board array inside its scope and provides methods to interact with it.

### 3. Arrays and Array Methods

Practiced:
- `forEach()`
- `every()`
- `some()`

These methods help render the board, check winning combinations, and detect draws.

### 4. DOM Manipulation

Used JavaScript to:
- Select HTML elements.
- Create board cells dynamically.
- Add CSS classes.
- Update cell content.
- Append elements to the game board.

### 5. Event Listeners

Used click event listeners to detect when a player selects a cell and trigger the game logic.

## Project Structure

```text
tic-tac-toe/
│
├── index.html
├── style.css
└── script.js
```

## Current Development Status

The core game logic and dynamic board rendering have been implemented.

Player name inputs have been introduced in the interface. The Start/Restart functionality and result display are still being developed.

## Future Improvements

- Complete player name registration.
- Implement a Start/Restart button.
- Display the winner's name.
- Display draw results on the page.
- Improve the user interface and styling.
- Add a better game experience for both players.

## Learning Objective

The main goal of this project is to strengthen JavaScript fundamentals by building a functional game while understanding how different parts of the application communicate with each other.
