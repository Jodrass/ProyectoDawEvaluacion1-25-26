// src/components/PokemonDetail.jsx
import React from "react";

const PokemonDetail = ({ pokemon, onClose }) => {
  if (!pokemon) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "white",
          borderRadius: "16px",
          padding: "24px",
          width: "80%",
          maxWidth: "800px",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <button
          onClick={onClose}
          style={{
            float: "right",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          ❌
        </button>

        <h2 style={{ textTransform: "capitalize" }}>{pokemon.name}</h2>

        <img
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
          style={{ width: "150px" }}
        />

        <h3>Tipos</h3>
        <ul>
          {pokemon.types.map((t) => (
            <li key={t.slot}>{t.type.name}</li>
          ))}
        </ul>

        <h3>Habilidades</h3>
        <ul>
          {pokemon.abilities.map((a) => (
            <li key={a.ability.name}>{a.ability.name}</li>
          ))}
        </ul>

        <h3>Movimientos (primeros 10)</h3>
        <ul>
          {pokemon.moves.slice(0, 10).map((m) => (
            <li key={m.move.name}>{m.move.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PokemonDetail;
