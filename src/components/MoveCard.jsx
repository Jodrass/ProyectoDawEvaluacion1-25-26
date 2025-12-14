import React from "react";

const typeColors = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

const MoveCard = ({ name, type, power, accuracy, pp }) => {
  const color = typeColors[type] || "#ccc";

  return (
    <div className="pokemon-card">
      <h3 className="pokemon-name">{name}</h3>

      <span
        className="type-badge"
        style={{ backgroundColor: color }}
      >
        {type}
      </span>

      <div className="move-stats">
        <p><strong>Poder:</strong> {power ?? "-"}</p>
        <p><strong>Precisión:</strong> {accuracy ?? "-"}</p>
        <p><strong>PP:</strong> {pp}</p>
      </div>
    </div>
  );
};


export default MoveCard;
