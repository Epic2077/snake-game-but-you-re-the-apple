import { startMovementLoop } from "./helper.js";
import { Snake } from "./snake.js";

export function startSnakeTimers() {
  Snake.pendingGrowth++;

  setInterval(() => {
    if (Snake.started) {
      Snake.pendingGrowth++;
    }
  }, 10000);

  setInterval(() => {
    if (Snake.started && Snake.speed > 50) {
      Snake.speed -= 20;
      startMovementLoop();
    }
  }, 10000);
}
