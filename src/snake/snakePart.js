export default function createSnakePart(isHead = false) {
  const part = document.createElement("div");
  part.classList.add("snake-body");
  part.classList.add("snake");

  if (isHead) {
    part.classList.remove("snake-body");
    part.classList.add("snake-head");
  }

  return part;
}
