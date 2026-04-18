export function bfs(gridRows, gridCols, snakePos, applePos) {
  //   console.log("BFS HEAD:", snakePos[0], "Apple:", applePos);
  const head = snakePos[0];

  const blocked = new Set();
  for (let i = 0; i < snakePos.length - 1; i++) {
    blocked.add(snakePos[i].row + "," + snakePos[i].col);
  }

  const queue = [head];
  const visited = new Set([head.row + "," + head.col]);
  const parent = new Map();

  const dirs = [
    { row: -1, col: 0, name: "up" },
    { row: 1, col: 0, name: "down" },
    { row: 0, col: -1, name: "left" },
    { row: 0, col: 1, name: "right" },
  ];

  while (queue.length > 0) {
    const current = queue.shift();
    // console.log("Exploring:", current);

    if (current.row === applePos.row && current.col === applePos.col)
      return reconstructPath(parent, head, applePos);

    for (const d of dirs) {
      const nr = current.row + d.row;
      const nc = current.col + d.col;

      if (nr < 0 || nr >= gridRows || nc < 0 || nc >= gridCols) continue;
      const id = nr + "," + nc;

      if (blocked.has(id)) continue;
      if (visited.has(id)) continue;

      visited.add(id);
      parent.set(id, { row: current.row, col: current.col, move: d.name });
      queue.push({ row: nr, col: nc });
    }
  }

  return null;
}

function reconstructPath(parent, start, goal) {
  let path = [];
  let current = goal.row + "," + goal.col;

  while (current !== start.row + "," + start.col) {
    const p = parent.get(current);
    path.push(current);
    current = p.row + "," + p.col;
  }

  path.reverse();
  return path;
}
