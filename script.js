let grid = 16;
const canvas = document.querySelector('.container');
const gridSize = grid * grid;

function createGrid() {
  for (let i = 0; i < gridSize; i++) {
    const sqDiv = document.createElement('div');
    sqDiv.classList.add('grid-item');
    canvas.appendChild(sqDiv);
  }
}

createGrid();