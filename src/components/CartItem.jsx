// 1. Import React
import React from "react";

// 2. Define CartItem component
//    - Props: item (with name, emoji, quantity), increment, decrement

// Render:
//    - Item emoji + name
//    - Quantity
//    - "+" button -> calls increment(item.name)
//    - "-" button -> calls decrement(item.name)

// Export CartItem

export default function CartItem({ item, increment, decrement }) {
  return (
    <div className="cart-item">
      {/* 3. Render item emoji + name */}
      <span className="cart-emoji">{item.image}</span>
      <span className="cart-name">{item.name}</span>

      {/* 3. Render quantity */}
      <span className="cart-qty">Qty: {item.quantity}</span>

      {/* 3. Render "-" button */}
      <button className="qty-btn" onClick={() => decrement(item.id)}>
        -
      </button>

      {/* 3. Render "+" button */}
      <button className="qty-btn" onClick={() => increment(item.id)}>
        +
      </button>
    </div>
  );
}
