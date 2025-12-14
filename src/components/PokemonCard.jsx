import React from "react";
import typeColors from "../utils/typeColors";


const PokemonCard = ({ pokemon, onSelect }) => {
  if (!pokemon) return null; // protección contra pokemon indefinido
  return (
    <div
      className="pokemon-card"
      onClick={() => onSelect(pokemon)}
      style={{ cursor: "pointer" }}
    >
      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        className="pokemon-image"
      />

      <h3 className="pokemon-name">{pokemon.name}</h3>

      <div className="types-container">
        {pokemon.types?.map((t) => (
          <span
            key={t.type.name}
            className="type-badge"
            style={{ backgroundColor: typeColors[t.type.name] }}
          >
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PokemonCard;
