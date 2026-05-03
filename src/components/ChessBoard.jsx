import { useState, useCallback } from 'react';
import { getValidMoves, makeMove, initializeBoard, WHITE, PIECES } from '../utils/chessLogic';
import './ChessBoard.css';

const PIECE_SYMBOLS = {
  P: '♟',
  R: '♜',
  N: '♞',
  B: '♝',
  Q: '♛',
  K: '♚',
};

export default function ChessBoard() {
  const [board, setBoard] = useState(initializeBoard());
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [validMoves, setValidMoves] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(WHITE);
  const [moveHistory, setMoveHistory] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState(null);

  const handleSquareClick = useCallback(
    (row, col) => {
      if (gameOver) return;

      // If clicking on a valid move, make the move
      if (selectedSquare && validMoves.some((move) => move[0] === row && move[1] === col)) {
        const newBoard = makeMove(board, selectedSquare[0], selectedSquare[1], row, col);
        setBoard(newBoard);
        setMoveHistory([...moveHistory, { from: selectedSquare, to: [row, col] }]);
        setCurrentPlayer(currentPlayer === WHITE ? 'black' : WHITE);
        setSelectedSquare(null);
        setValidMoves([]);
        return;
      }

      // If clicking on own piece, select it
      const piece = board[row][col];
      if (piece && piece.color === currentPlayer) {
        setSelectedSquare([row, col]);
        const moves = getValidMoves(board, row, col);
        setValidMoves(moves);
      } else {
        setSelectedSquare(null);
        setValidMoves([]);
      }
    },
    [board, selectedSquare, validMoves, currentPlayer, moveHistory, gameOver]
  );

  const resetGame = () => {
    setBoard(initializeBoard());
    setSelectedSquare(null);
    setValidMoves([]);
    setCurrentPlayer(WHITE);
    setMoveHistory([]);
    setGameOver(false);
    setWinner(null);
  };

  const deselectPiece = () => {
    setSelectedSquare(null);
    setValidMoves([]);
  };

  return (
    <div className="chess-container">
      <div className="main-content">
        <div className="board-section">
          <div className="board-wrapper">
            <div className="chess-board">
              {board.map((row, rowIndex) =>
                row.map((piece, colIndex) => {
                  const isSelected =
                    selectedSquare && selectedSquare[0] === rowIndex && selectedSquare[1] === colIndex;
                  const isValidMove = validMoves.some(
                    (move) => move[0] === rowIndex && move[1] === colIndex
                  );
                  const isLightSquare = (rowIndex + colIndex) % 2 === 0;

                  return (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className={`square ${isLightSquare ? 'light' : 'dark'} ${
                        isSelected ? 'selected' : ''
                      } ${isValidMove ? 'valid-move' : ''}`}
                      onClick={() => handleSquareClick(rowIndex, colIndex)}
                    >
                      {isValidMove && <div className="move-indicator"></div>}
                      {piece && (
                        <div className={`piece ${piece.color}`}>
                          {PIECE_SYMBOLS[piece.type]}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            <div className="board-labels">
              <div className="files">
                {['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((file) => (
                  <div key={file}>{file}</div>
                ))}
              </div>
              <div className="ranks">
                {[8, 7, 6, 5, 4, 3, 2, 1].map((rank) => (
                  <div key={rank}>{rank}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="sidebar">
          <div className="header-section">
            <h1>♟ CHESS</h1>
            <p className="subtitle">Classic Board Game</p>
          </div>

          <div className="status-section">
            <div className="status-card">
              <div className="status-label">Current Player</div>
              <div className={`player-display ${currentPlayer === WHITE ? 'white' : 'black'}`}>
                <div className="player-circle"></div>
                <span>{currentPlayer === WHITE ? 'White' : 'Black'}</span>
              </div>
            </div>

            {gameOver && (
              <div className="game-over-card">
                <div className="game-over-title">Game Over</div>
                <div className="game-over-result">{winner ? `${winner} Wins!` : 'Draw'}</div>
              </div>
            )}

            <button className="reset-btn" onClick={resetGame}>
              New Game
            </button>

            {selectedSquare && (
              <button className="deselect-btn" onClick={deselectPiece}>
                Deselect Piece
              </button>
            )}
          </div>

          {moveHistory.length > 0 && (
            <div className="history-section">
              <h3>Move History</h3>
              <div className="moves-list">
                {moveHistory.map((move, index) => {
                  const fromFile = String.fromCharCode(97 + move.from[1]);
                  const fromRank = 8 - move.from[0];
                  const toFile = String.fromCharCode(97 + move.to[1]);
                  const toRank = 8 - move.to[0];
                  return (
                    <div key={index} className="move-item">
                      <span className="move-number">{index + 1}.</span>
                      <span className="move-notation">
                        {fromFile}
                        {fromRank} → {toFile}
                        {toRank}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="stats-section">
            <div className="stat-item">
              <span className="stat-label">Total Moves:</span>
              <span className="stat-value">{moveHistory.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
