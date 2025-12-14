import React, { useEffect, useState } from "react";
import ItemCard from "../components/ItemCard";
import ItemDetail from "../components/ItemDetail";

const ItemsPage = () => {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const fetchItems = async () => {
      const res = await fetch("https://pokeapi.co/api/v2/item?limit=30");
      const data = await res.json();

      const detailed = await Promise.all(
        data.results.map(async (i) => {
          const r = await fetch(i.url);
          return r.json();
        })
      );

      setItems(detailed);
    };

    fetchItems();
  }, []);

  return (
    <>
      <div className="pokemon-grid">
        {items.map((i) => (
          <ItemCard key={i.id} item={i} onSelect={setSelectedItem} />
        ))}
      </div>

      <ItemDetail
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </>
  );
};

export default ItemsPage;
