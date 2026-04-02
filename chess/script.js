// Unicode pieces
const pieces = {
  'bR':'♜','bN':'♞','bB':'♝','bQ':'♛','bK':'♚','bP':'♟',
  'wR':'♖','wN':'♘','wB':'♗','wQ':'♕','wK':'♔','wP':'♙'
};

// Starting board setup
const boardSetup = [
  ['bR','bN','bB','bQ','bK','bB','bN','bR'],
  ['bP','bP','bP','bP','bP','bP','bP','bP'],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['wP','wP','wP','wP','wP','wP','wP','wP'],
  ['wR','wN','wB','wQ','wK','wB','wN','wR'],
];

const board = document.getElementById('chess-board');

function renderBoard() {
  board.innerHTML = '';
  for(let row=0; row<8; row++){
    for(let col=0; col<8; col++){
      const square = document.createElement('div');
      square.classList.add('square');
      square.classList.add((row + col) % 2 === 0 ? 'white' : 'black');
      square.textContent = pieces[boardSetup[row][col]] || '';
      board.appendChild(square);
    }
  }
}

renderBoard();