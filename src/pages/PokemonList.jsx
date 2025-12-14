import React, { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import PokemonDetail from "../components/PokemonDetail";

const PokemonList = () => {
  const [pokemons, setPokemons] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  useEffect(() => {
    const fetchPokemons = async () => {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=300");
      const data = await res.json();

      const detailed = await Promise.all(
        data.results.map(async (p) => {
          const r = await fetch(p.url);
          return r.json();
        })
      );

      setPokemons(detailed);
    };

    fetchPokemons();
  }, []);

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
          justifyItems: "center",
        }}
      >
        {pokemons.map((p) => (
          <PokemonCard
            key={p.id}
            pokemon={p}
            onSelect={setSelectedPokemon}
          />
        ))}
      </div>

      <PokemonDetail
        pokemon={selectedPokemon}
        onClose={() => setSelectedPokemon(null)}
      />
    </>
  );
};


export default PokemonList;
