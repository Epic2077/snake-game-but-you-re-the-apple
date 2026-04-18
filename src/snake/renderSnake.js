import { Snake } from "./snake.js";
import createSnakePart from "./snakePart.js";

export default function renderSnake() {
  document.querySelectorAll(".snake").forEach((s) => s.remove());

  Snake.snakePos.forEach((segment, index) => {
    const block = document.getElementById(
      `path-${segment.row}-block-${segment.col}`,
    );

    const part = createSnakePart(index === 0);
    block.append(part);
  });
}
