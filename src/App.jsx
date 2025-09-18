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

  function addToCart(plant) {
    setCart((prevCart) => {
      // check if plant already in cart
      const exists = prevCart.some((item) => item.id === plant.id);
      // output will be T or F

      if (exists) {
        // if exists update with .map
        return prevCart.map((item) => {
          if (item.id === plant.id) {
            // return { ...item, quantity: item.quantity + 1 }; -- dont like shorthand
            return {
              id: item.id,
              name: item.name,
              image: item.image,
              quantity: item.quantity + 1,
            };
          }
          return item;
        });
      } else {
        // if not exists → add new item with quantity 1
        // return [...prevCart, { ...plant, quantity: 1 }]; -- dont liike shorthand
        return prevCart.concat({
          id: plant.id,
          name: plant.name,
          image: plant.image,
          quantity: 1,
        });
      }
    });
  }

  // 6. Define function to increment quantity of a cart item

  function incrementItem(plantId) {
    // Update cart state based on its previous value
    setCart((prevCart) => {
      // Loop through each item in the cart
      return prevCart.map((item) => {
        // If this is the item we want to increment
        if (item.id === plantId) {
          // Return a new object with quantity increased by 1
          return {
            id: item.id,
            name: item.name,
            image: item.image,
            quantity: item.quantity + 1,
          };
        }
        // Otherwise, return the item unchanged
        return item;
      });
    });
  }

  // 7. Define function to decrement quantity of a cart item
  //    - if quantity <= 0, remove it from cart

  function decrementItem(plantId) {
    // Update cart state based on its previous value
    setCart((prevCart) => {
      // Loop through each item in the cart
      return (
        prevCart
          .map((item) => {
            // If this is the item we want to decrement
            if (item.id === plantId) {
              // Return a new object with quantity decreased by 1
              return {
                id: item.id,
                name: item.name,
                image: item.image,
                quantity: item.quantity - 1,
              };
            }
            // Otherwise, return the item unchanged
            return item;
          })
          // Remove items where quantity is 0 or less
          .filter((item) => item.quantity > 0)
      );
    });
  }

  // 8. Return JSX:
  //    - Render header/title
  //    - Render <PlantList> and pass plants + addToCart function
  //    - Render <Cart> and pass cart + increment/decrement functions

  // temp just to prove it renders
  // return (
  //   <div>
  //     <h1>Proper Plants</h1>
  //     <PlantList />
  //     <Cart />
  //   </div>
  // );

  return (
    <div className="container">
      <h1 className="header">Proper Plants</h1>

      <div className="main">
        <div>
          <PlantList plants={PLANTS} addToCart={addToCart} />
        </div>

        <Cart cart={cart} increment={incrementItem} decrement={decrementItem} />
      </div>
    </div>
  );
}
