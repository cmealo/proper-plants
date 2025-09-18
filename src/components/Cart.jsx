// 1. Import React and CartItem
import React from "react";
import CartItem from "./CartItem";

// 2. Define Cart component
//    - Props: cart, increment, decrement

// Inside, map over cart array
//    - For each item, render a <CartItem>
//    - Pass item data, increment, decrement as props

// Export Cart

//    - Receives props: cart (array of items), increment, decrement (functions)
export default function Cart({ cart, increment, decrement }) {
  return (
    <div style={{ marginTop: "24px" }}>
      <h2>Cart</h2>

      {/* 3. If cart is empty, show a message */}
      {cart.length === 0 && <p>Your cart is empty.</p>}

      {/* 3. Otherwise, map over cart items */}
      {cart.map((item) => (
        <CartItem
          key={item.id} // unique key
          item={item} // pass full item
          increment={increment}
          decrement={decrement}
        />
      ))}
    </div>
  );
}
