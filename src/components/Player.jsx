import { useState } from "react";

export default function Player({ initialPlayerName, playerSymbol, isActive }) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(initialPlayerName);

  function handleEditButton() {
    setIsEditing((prevValue) => !prevValue);
  }

  function handleInputChange(event) {
    setPlayerName(event.target.value);
  }

  return (
    <li className={isActive ? "active" : null}>
      <span className="player">
        {isEditing ? (
          <input
            required
            type="text"
            placeholder="Enter Name"
            value={playerName}
            onChange={handleInputChange}
          />
        ) : (
          <span className="player-name">{playerName} </span>
        )}

        <span className="player-symbol">{playerSymbol}</span>
      </span>
      <button onClick={handleEditButton}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
