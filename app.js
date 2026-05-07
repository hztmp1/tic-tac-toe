document.addEventListener('DOMContentLoaded', () => {
  const cells = Array.from(document.querySelectorAll('.cell'));
  const status = document.getElementById('status');
  const resetBtn = document.getElementById('reset');

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let board = Array(9).fill(null);
  let currentPlayer = 'X';

  const render = () => {
    board.forEach((mark, i) => {
      cells[i].textContent = mark || '';
      cells[i].disabled = !!mark;
    });
    status.textContent = checkGameOver() || `Player ${currentPlayer}'s turn`;
  };

  const checkWin = (player) => winningCombos.some(combo =>
    combo.every(idx => board[idx] === player)
  );

  const checkGameOver = () => {
    if (checkWin('X')) return 'Player X wins!';
    if (checkWin('O')) return 'Player O wins!';
    if (board.every(cell => cell)) return "It's a draw!";
    return null;
  };

  const handleClick = (e) => {
    const idx = Number(e.target.dataset.index);
    if (board[idx]) return;
    board[idx] = currentPlayer;
    if (!checkGameOver()) {
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    }
    render();
  };

  const resetGame = () => {
    board = Array(9).fill(null);
    currentPlayer = 'X';
    render();
  };

  cells.forEach(cell => cell.addEventListener('click', handleClick));
  resetBtn.addEventListener('click', resetGame);

  render();
});
