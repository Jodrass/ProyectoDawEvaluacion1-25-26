import React, { useState } from "react";
import PokemonCard from "../components/PokemonCard";
import PokemonDetail from "../components/PokemonDetail";

const TeamBuilder = () => {
  const [team, setTeam] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null); // <-- añadir

  const generateTeam = async () => {
    const newTeam = [];

    for (let i = 0; i < 6; i++) {
      const id = Math.floor(Math.random() * 150) + 1;
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const pk = await res.json();
      newTeam.push(pk);
    }

    setTeam(newTeam);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <button className="btn btn-primary my-4" onClick={generateTeam}>
        Generar Equipo Pokémon
      </button>

      <div className="pokemon-grid">
        {team.map((p) => (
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
    </div>
  );
};

export default TeamBuilder;
