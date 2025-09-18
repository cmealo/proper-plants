// 1. Import React and PlantCard
import React from "react"; // no need for useState here, App handles state
import PlantCard from "./PlantCard";

// 2. Define PlantList component
//    - Receives props: plants (array of all plants) and addToCart (function)
export default function PlantList({ plants, addToCart }) {
  return (
    <div className="plant-grid">
      {/* 3. Loop over the plants array passed in as a prop */}
      {plants.map((plant) => (
        // 4. For each plant, render a PlantCard
        //    - Give it a unique key (plant.id)
        //    - Pass the whole plant object
        //    - Pass the addToCart function
        <PlantCard key={plant.id} plant={plant} addToCart={addToCart} />
      ))}
    </div>
  );
}
