// Chess piece types
export const PIECES = {
  PAWN: 'P',
  ROOK: 'R',
  KNIGHT: 'N',
  BISHOP: 'B',
  QUEEN: 'Q',
  KING: 'K',
};

// Colors
export const WHITE = 'white';
export const BLACK = 'black';

// Initialize chess board
export const initializeBoard = () => {
  const board = Array(8)
    .fill(null)
    .map(() => Array(8).fill(null));

  // Setup white pieces
  board[7][0] = { type: PIECES.ROOK, color: WHITE };
  board[7][1] = { type: PIECES.KNIGHT, color: WHITE };
  board[7][2] = { type: PIECES.BISHOP, color: WHITE };
  board[7][3] = { type: PIECES.QUEEN, color: WHITE };
  board[7][4] = { type: PIECES.KING, color: WHITE };
  board[7][5] = { type: PIECES.BISHOP, color: WHITE };
  board[7][6] = { type: PIECES.KNIGHT, color: WHITE };
  board[7][7] = { type: PIECES.ROOK, color: WHITE };

  for (let i = 0; i < 8; i++) {
    board[6][i] = { type: PIECES.PAWN, color: WHITE };
  }

  // Setup black pieces
  board[0][0] = { type: PIECES.ROOK, color: BLACK };
  board[0][1] = { type: PIECES.KNIGHT, color: BLACK };
  board[0][2] = { type: PIECES.BISHOP, color: BLACK };
  board[0][3] = { type: PIECES.QUEEN, color: BLACK };
  board[0][4] = { type: PIECES.KING, color: BLACK };
  board[0][5] = { type: PIECES.BISHOP, color: BLACK };
  board[0][6] = { type: PIECES.KNIGHT, color: BLACK };
  board[0][7] = { type: PIECES.ROOK, color: BLACK };

  for (let i = 0; i < 8; i++) {
    board[1][i] = { type: PIECES.PAWN, color: BLACK };
  }

  return board;
};

// Get valid moves for a piece
export const getValidMoves = (board, row, col) => {
  const piece = board[row][col];
  if (!piece) return [];

  const moves = [];

  const addMove = (r, c) => {
    if (r >= 0 && r < 8 && c >= 0 && c < 8) {
      const target = board[r][c];
      if (!target || target.color !== piece.color) {
        moves.push([r, c]);
      }
    }
  };

  const addMovesInDirection = (directions, maxSteps = 8) => {
    for (const [dr, dc] of directions) {
      for (let step = 1; step <= maxSteps; step++) {
        const newRow = row + dr * step;
        const newCol = col + dc * step;

        if (newRow < 0 || newRow >= 8 || newCol < 0 || newCol >= 8) break;

        const target = board[newRow][newCol];
        if (!target) {
          moves.push([newRow, newCol]);
        } else if (target.color !== piece.color) {
          moves.push([newRow, newCol]);
          break;
        } else {
          break;
        }
      }
    }
  };

  switch (piece.type) {
    case PIECES.PAWN: {
      const direction = piece.color === WHITE ? -1 : 1;
      const startRow = piece.color === WHITE ? 6 : 1;

      // Move forward
      const oneStep = row + direction;
      if (oneStep >= 0 && oneStep < 8 && !board[oneStep][col]) {
        moves.push([oneStep, col]);

        // Move two squares from starting position
        const twoStep = row + direction * 2;
        if (row === startRow && !board[twoStep][col]) {
          moves.push([twoStep, col]);
        }
      }

      // Capture diagonally
      [-1, 1].forEach((dc) => {
        const newRow = row + direction;
        const newCol = col + dc;
        if (
          newRow >= 0 &&
          newRow < 8 &&
          newCol >= 0 &&
          newCol < 8 &&
          board[newRow][newCol] &&
          board[newRow][newCol].color !== piece.color
        ) {
          moves.push([newRow, newCol]);
        }
      });
      break;
    }

    case PIECES.ROOK: {
      addMovesInDirection([
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ]);
      break;
    }

    case PIECES.KNIGHT: {
      const knightMoves = [
        [-2, -1],
        [-2, 1],
        [-1, -2],
        [-1, 2],
        [1, -2],
        [1, 2],
        [2, -1],
        [2, 1],
      ];
      knightMoves.forEach(([dr, dc]) => addMove(row + dr, col + dc));
      break;
    }

    case PIECES.BISHOP: {
      addMovesInDirection([
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ]);
      break;
    }

    case PIECES.QUEEN: {
      addMovesInDirection([
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ]);
      break;
    }

    case PIECES.KING: {
      addMovesInDirection([
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ]);
      break;
    }

    default:
      break;
  }

  return moves;
};

// Make a move on the board
export const makeMove = (board, fromRow, fromCol, toRow, toCol) => {
  const newBoard = board.map((row) => [...row]);
  newBoard[toRow][toCol] = newBoard[fromRow][fromCol];
  newBoard[fromRow][fromCol] = null;
  return newBoard;
};
