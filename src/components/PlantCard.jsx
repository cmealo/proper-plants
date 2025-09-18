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
    <div className="plant-card">
      {/* 3. Render plant emoji */}
      <div className="plant-emoji">{plant.image}</div>

      {/* 3. Render plant name */}
      <div className="plant-name">{plant.name}</div>

      {/* 3. Render button to add plant to cart */}
      <button
        className="button button-primary"
        onClick={() => addToCart(plant)} //  call function with this plant
        aria-label={`Add ${plant.name} to cart`}
      >
        Add to cart
      </button>
    </div>
  );
}

// inline styles for testing
