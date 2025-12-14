import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PokemonCard from "../components/PokemonCard";
import ItemCard from "../components/ItemCard";
import MoveCard from "../components/MoveCard";
import PokemonDetail from "../components/PokemonDetail";
import ItemDetail from "../components/ItemDetail";


const SearchResults = () => {
  const [params] = useSearchParams();
  const q = params.get("q")?.toLowerCase() || "";

  const [loading, setLoading] = useState(true);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [pokemons, setPokemons] = useState([]);
  const [items, setItems] = useState([]);
  const [moves, setMoves] = useState([]);

  useEffect(() => {
    if (!q) return;

    const fetchAll = async () => {
      setLoading(true);

      // -------- POKÉMON --------
      const pRes = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000");
      const pData = await pRes.json();

      const filteredP = pData.results.filter((p) =>
        p.name.toLowerCase().includes(q)
      );

      const detailedPokemons = await Promise.all(
        filteredP.map(async (p) => {
          const res = await fetch(p.url);
          return res.json();
        })
      );

      // -------- ITEMS --------
      const iRes = await fetch("https://pokeapi.co/api/v2/item?limit=1000");
      const iData = await iRes.json();

      const filteredI = iData.results.filter((i) =>
        i.name.toLowerCase().includes(q)
      );

      const detailedItems = await Promise.all(
        filteredI.map(async (i) => {
          const res = await fetch(i.url);
          return res.json();
        })
      );

      // -------- MOVES --------
      const mRes = await fetch("https://pokeapi.co/api/v2/move?limit=1000");
      const mData = await mRes.json();

      const filteredM = mData.results.filter((m) =>
        m.name.toLowerCase().includes(q)
      );

      const detailedMoves = await Promise.all(
        filteredM.map(async (m) => {
          const res = await fetch(m.url);
          return res.json();
        })
      );

      setPokemons(detailedPokemons);
      setItems(detailedItems);
      setMoves(detailedMoves);
      setLoading(false);
    };

    fetchAll();
  }, [q]);

  if (!q) return <p className="loading-text">Escribe algo para buscar.</p>;
  if (loading) return <p className="loading-text">Buscando "{q}"...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Resultados para "{q}"</h2>

      <h3>Pokémon</h3>
      <div className="pokemon-grid">
        {pokemons.map((p) => (
          <PokemonCard
            key={p.id}
            pokemon={p}
            onSelect={setSelectedPokemon}
          />
        ))}
        {pokemons.length === 0 && <p>No se encontraron Pokémon.</p>}
      </div>

      <h3>Objetos</h3>
      <div className="pokemon-grid">
        {items.map((i) => (
          <ItemCard
            key={i.id}
            item={i}
            onSelect={setSelectedItem}
          />
        ))}
        {items.length === 0 && <p>No se encontraron objetos.</p>}
      </div>

      <h3>Movimientos</h3>
      <div className="pokemon-grid">
        {moves.map((m) => (
          <MoveCard
            key={m.id}
            name={m.name}
            type={m.type?.name}
            power={m.power}
            accuracy={m.accuracy}
            pp={m.pp}
          />
        ))}
        {moves.length === 0 && <p>No se encontraron movimientos.</p>}
      </div>

      <PokemonDetail
        pokemon={selectedPokemon}
        onClose={() => setSelectedPokemon(null)}
      />

      <ItemDetail
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

    </div>
  );
};

export default SearchResults;
