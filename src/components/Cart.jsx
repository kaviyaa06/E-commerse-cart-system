import React from "react";
import { useCartStore } from "../store/cartStore";

export default function Cart() {
  const { cart, total, removeFromCart, updateQty } = useCartStore();

  return (
    <div className="cart">
      <h2>🛍 Your Cart</h2>
      {cart.length === 0 ? <p>No items yet!</p> : (
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price} x
              <input
                type="number"
                value={item.qty}
                min="1"
                onChange={(e) => updateQty(item.id, parseInt(e.target.value))}
              />
              <button onClick={() => removeFromCart(item.id)}>❌</button>
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}
