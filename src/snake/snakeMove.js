import { applePos } from "../apple/apple.js";
import { gameOver } from "../bin/gameOver.js";
import { getNextDirectionFromPath } from "./helper.js";
import { bfs } from "./pathFinding.js";
import renderSnake from "./renderSnake.js";
import { Snake } from "./snake.js";
// import { autoChooseDirection } from "./snakeAi.js";

export default function moveSnake() {
  if (!Snake.started) return;

  // 1. Run BFS
  const path = bfs(
    11, // rows
    14, // cols
    Snake.snakePos,
    applePos,
  );

  // 2. Convert path → direction
  if (path) {
    const dir = getNextDirectionFromPath(path, Snake.snakePos[0]);
    if (dir) Snake.direction = dir;
  }

  //   autoChooseDirection();

  const head = Snake.snakePos[0];
  let newHead = { row: head.row, col: head.col };

  let moved = false;

  if (Snake.direction === "right" && head.col < 14) {
    newHead.col++;
    moved = true;
  }
  if (Snake.direction === "left" && head.col > 0) {
    newHead.col--;
    moved = true;
  }
  if (Snake.direction === "up" && head.row > 0) {
    newHead.row--;
    moved = true;
  }
  if (Snake.direction === "down" && head.row < 11) {
    newHead.row++;
    moved = true;
  }

  if (!moved) {
    return;
  }

  Snake.snakePos.unshift(newHead);

  if (Snake.pendingGrowth > 0) {
    Snake.pendingGrowth--;
  } else {
    Snake.snakePos.pop();
  }

  if (head.row === applePos.row && head.col === applePos.col) {
    gameOver();
  }

  renderSnake();
}
