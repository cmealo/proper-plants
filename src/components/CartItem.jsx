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
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "8px",
      }}
    >
      {/* 3. Render item emoji + name */}
      <span style={{ fontSize: "24px" }}>{item.image}</span>
      <span style={{ flexGrow: 1 }}>{item.name}</span>

      {/* 3. Render quantity */}
      <span>Qty: {item.quantity}</span>

      {/* 3. Render "-" button */}
      <button onClick={() => decrement(item.id)}>-</button>

      {/* 3. Render "+" button */}
      <button onClick={() => increment(item.id)}>+</button>
    </div>
  );
}
