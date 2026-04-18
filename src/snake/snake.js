import { startMovementLoop } from "./helper.js";
import renderSnake from "./renderSnake.js";
import moveSnake from "./snakeMove.js";

export const Snake = {
  snakePos: [{ row: 11, col: 0 }],
  direction: "right",
  pendingGrowth: 0,
  speed: 360,
  started: false,
  moveTimer: null,
};

export default function snake() {
  renderSnake();
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" && Snake.direction !== "left")
      Snake.direction = "right";

    if (e.key === "ArrowLeft" && Snake.direction !== "right")
      Snake.direction = "left";

    if (e.key === "ArrowUp" && Snake.direction !== "down")
      Snake.direction = "up";

    if (e.key === "ArrowDown" && Snake.direction !== "up")
      Snake.direction = "down";
  });

  startMovementLoop();
}
