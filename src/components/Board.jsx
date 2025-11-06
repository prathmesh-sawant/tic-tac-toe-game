import React, { useState } from "react";
import Square from "./Square.jsx";
import "./Board.css"; // 

const Board = () => {
  const [square, setSquare] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const handleClick = (index) => {
    if (square[index] !== null || checkWinner()) return;

    const copySquare = [...square];
    copySquare[index] = isXTurn ? "X" : "O";
    setSquare(copySquare);
    setIsXTurn(!isXTurn);
  };

  const checkWinner = () => {
    const winnerLogic = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of winnerLogic) {
      if (square[a]!== null && square[a] === square[b] && square[a] === square[c]) {
        return square[a];
      }
    }
    return null;
  };

  const isWinner = checkWinner();
  const isDraw = !isWinner && square.every((sq) => sq !== null);

  const handleReset = () => {
    setSquare(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <div className="game-container">
      <h1 className="game-title">🎯 Tic Tac Toe</h1>

      {isWinner ? (
        <div className="result-container">
          <h2 className="winner-text">{isWinner} Wins! 🏆</h2>
          <button className="reset-btn" onClick={handleReset}>
            Restart Game
          </button>
        </div>
      ) : isDraw ? (
        <div className="result-container">
          <h2 className="draw-text">It's a Draw! 🤝</h2>
          <button className="reset-btn" onClick={handleReset}>
            Restart Game
          </button>
        </div>
      ) : (
        <>
          <h3 className="turn-text">
            {isXTurn ? "X's Turn ✖️" : "O's Turn ⭕"}
          </h3>

          <div className="board">
            {square.map((value, index) => (
              <Square
                key={index}
                value={value}
                onClick={() => handleClick(index)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Board;
