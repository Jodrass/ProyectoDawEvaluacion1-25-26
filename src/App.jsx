// App.jsx
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import PokemonList from "./pages/PokemonList";
import ItemsPage from "./pages/ItemsPage";
import MovesPage from "./pages/MovesPage";
import TeamBuilder from "./pages/TeamBuilder";
import SearchResults from "./pages/SearchResults";
import "bootstrap/dist/css/bootstrap.min.css";
import "./PokemonStyles.css";

function App() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <nav className="navbar">
        <h2 className="navbar-title">Pokédex</h2>

        <form className="navbar-search" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Buscar Pokémon, objetos, movimientos..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Buscar</button>
        </form>

        <ul className="navbar-links">
          <li><Link to="/">Pokémon</Link></li>
          <li><Link to="/items">Objetos</Link></li>
          <li><Link to="/moves">Movimientos</Link></li>
          <li><Link to="/team">Team Builder</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<PokemonList />} />
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/moves" element={<MovesPage />} />
        <Route path="/team" element={<TeamBuilder />} />
        <Route path="/search" element={<SearchResults />} />
      </Routes>
    </>
  );
}

export default App;
