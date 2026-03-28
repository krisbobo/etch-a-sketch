let grid;
const canvas = document.querySelector('.container');
const btn = document.querySelector('.popup');

btn.addEventListener('click', () => {
  do {
    grid = prompt('Enter a number between 1 and 100');
    canvas.innerHTML = '';
  } while (grid < 1 || grid > 100);
    createGrid(grid);
});

function createGrid(size) {
  for (let i = 0; i < size * size; i++) {
    const sqDiv = document.createElement('div');
    sqDiv.classList.add('grid-item');
    sqDiv.style.width = `${100 / size}%`
    canvas.appendChild(sqDiv);
  }
}

createGrid(16);