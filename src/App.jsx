import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import { useState } from "react";

function App() {
  const [activePlayer, setActivePlayer] = useState("X");

  //called to update the active player or switch player
  function handleSelectSquare() {
    setActivePlayer((currentPlayer) => (currentPlayer === "X" ? "O" : "X"));
  }
  return (
    <div id="game-container">
      <ol id="players" className="highlight-player">
        <Player
          initialPlayerName="Player 1"
          playerSymbol="X"
          isActive={activePlayer === "X"}
        />
        <Player
          initialPlayerName="Player 2"
          playerSymbol="O"
          isActive={activePlayer === "O"}
        />
      </ol>
      <GameBoard
        onSelectSquare={handleSelectSquare}
        activePlayer={activePlayer}
      />
    </div>
  );
}

export default App;
