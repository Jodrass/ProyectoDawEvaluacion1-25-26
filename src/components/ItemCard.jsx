import React from "react";

const ItemCard = ({ item, onSelect }) => {
  return (
    <div
      className="pokemon-card"
      onClick={() => onSelect(item)}
      style={{ cursor: "pointer" }}
    >
      <img
        src={item.sprites.default}
        alt={item.name}
        className="pokemon-image"
      />

      <h3 className="pokemon-name">{item.name}</h3>
    </div>
  );
};

export default ItemCard;
