// 1. Import React
import React from "react";

// 2. Define PlantCard component
//    - Props: plant (object with name + emoji), addToCart

// Render:
//    - Plant emoji
//    - Plant name
//    - Button "Add to cart"
//      -> onClick should call addToCart(plant)

// Export PlantCard

export default function PlantCard({ plant, addToCart }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "12px",
        borderRadius: "8px",
        textAlign: "center",
      }}
    >
      {/* 3. Render plant emoji */}
      <div style={{ fontSize: "32px" }}>{plant.image}</div>

      {/* 3. Render plant name */}
      <div style={{ marginTop: "6px", fontWeight: "bold" }}>{plant.name}</div>

      {/* 3. Render button to add plant to cart */}
      <button
        onClick={() => addToCart(plant)} // call function with this plant
        style={{ marginTop: "8px", padding: "6px 12px", cursor: "pointer" }}
      >
        Add to cart
      </button>
    </div>
  );
}

// inline styles for testing
