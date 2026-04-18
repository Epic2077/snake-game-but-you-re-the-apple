import { Snake } from "./snake.js";
import moveSnake from "./snakeMove.js";

export function getNextDirectionFromPath(path, head) {
  if (!path || path.length === 0) return null;

  const [next] = path;
  const [row, col] = next.split(",").map(Number);

  if (row < head.row) return "up";
  if (row > head.row) return "down";
  if (col < head.col) return "left";
  if (col > head.col) return "right";

  return null;
}

export function startMovementLoop() {
  // clear old timer if exists
  if (Snake.moveTimer) clearInterval(Snake.moveTimer);

  Snake.moveTimer = setInterval(() => {
    moveSnake();
    // console.log("speed:", Snake.speed);
  }, Snake.speed);
}
