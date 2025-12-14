import React from "react";

const ItemDetail = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}>❌</button>

        <h2>{item.name}</h2>
        <img src={item.sprites.default} alt={item.name} />

        <p>
          {
            item.effect_entries.find(
              (e) => e.language.name === "en"
            )?.effect
          }
        </p>
      </div>
    </div>
  );
};

export default ItemDetail;
