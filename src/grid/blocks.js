export default function blocks(rowElement, rowIndex) {
  for (let b = 0; b <= 14; b++) {
    const block = document.createElement("div");
    block.id = `path-${rowIndex}-block-${b}`;
    block.classList = "block";
    rowElement.append(block);
  }
}
