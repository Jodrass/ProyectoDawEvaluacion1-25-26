import React, { useEffect, useState } from "react";
import MoveCard from "../components/MoveCard";

const MovesPage = () => {
  const [moves, setMoves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMoves = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/move?limit=200");
        const data = await res.json();

        const detailed = await Promise.all(
          data.results.map(async (m) => {
            const r = await fetch(m.url);
            return await r.json();
          })
        );

        setMoves(detailed);
        setLoading(false);
      } catch (error) {
        console.error("Error cargando movimientos:", error);
      }
    };

    loadMoves();
  }, []);

  if (loading) return <p className="loading-text">Cargando movimientos...</p>;

  return (
    <div className="pokemon-list">
      {moves.map((m) => (
        <MoveCard
          key={m.id}
          name={m.name}
          type={m.type.name}
          power={m.power}
          accuracy={m.accuracy}
          pp={m.pp}
        />
      ))}
    </div>
  );
};

export default MovesPage;

