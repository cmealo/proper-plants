// 1. Import React, useState, and the plant data
import React, { useState } from "react";
import PLANTS from "./data.js";

// 2. Import your components (PlantList, Cart)
import PlantList from "./components/PlantList";
import Cart from "./components/Cart";

// 3. Define App component
export default function App() {
  // 4. Create cart state (array of cart items)

  const [cart, setCart] = useState([]); // start with empty cart

  // 5. Define function to add a plant to cart
  //    - if already in cart, increment quantity
  //    - if not, add with quantity 1

  // 6. Define function to increment quantity of a cart item
  // 7. Define function to decrement quantity of a cart item
  //    - if quantity <= 0, remove it from cart
  // 8. Return JSX:
  //    - Render header/title
  //    - Render <PlantList> and pass plants + addToCart function
  //    - Render <Cart> and pass cart + increment/decrement functions
  // temp just to prove it renders
  return (
    <div>
      <h1>Proper Plants</h1>
      <PlantList />
      <Cart />
    </div>
  );
}
