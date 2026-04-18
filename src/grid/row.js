import blocks from "./blocks.js";

export default function createRows() {
  const container = document.getElementById("play-ground");

  for (let r = 0; r <= 11; r++) {
    const row = document.createElement("div");
    row.id = `path-row-${r}`;
    row.classList.add("path");
    container.append(row);

    blocks(row, r);
  }
}
