import { applePos } from "../apple/apple.js";
import { Snake } from "./snake.js";

export function autoChooseDirection() {
  const head = Snake.snakePos[0];

  if (applePos.col > head.col && Snake.direction !== "left")
    Snake.direction = "right";
  else if (applePos.col < head.col && Snake.direction !== "right")
    Snake.direction = "left";
  else if (applePos.row > head.row && Snake.direction !== "up")
    Snake.direction = "down";
  else if (applePos.row < head.row && Snake.direction !== "down")
    Snake.direction = "up";
}
