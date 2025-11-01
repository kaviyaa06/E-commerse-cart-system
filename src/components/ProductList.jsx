import React from "react";
import { useCartStore } from "../store/cartStore";

const products = [
  { id: 1, name: "Cute Bunny Pen 🐰", price: 2.5 },
  { id: 2, name: "Strawberry Notebook 🍓", price: 5.0 },
  { id: 3, name: "Kawaii Eraser 🧸", price: 1.5 },
  { id: 4, name: "Pink Gel Pen Set 🩷", price: 3.8 },
  { id: 5, name: "Lovely Stickers 💕", price: 2.2 },
  { id: 6, name: "Pastel Pencil Case 🎒", price: 4.0 },
  { id: 7, name: "Washi Tape Roll Set 🎀", price: 3.0 },
  { id: 8, name: "Cute Planner 2026 📘", price: 6.5 },
  { id: 9, name: "Sticker Sheet – Unicorn 🦄", price: 2.8 },
  { id: 10, name: "Acrylic Pen Stand 🖊️", price: 7.0 },
  { id: 11, name: "Mini Sharpener Set ✏️", price: 1.9 },
  { id: 12, name: "Floral Spiral Notebook 🌼", price: 5.5 },
  { id: 13, name: "Pastel Highlighter Set 🖍️", price: 4.5 },
  { id: 14, name: "Cute Character Sticky Notes 📌", price: 2.7 },
  { id: 15, name: "Decorative Binder Clips 🖇️", price: 3.3 },
  { id: 16, name: "Cute Desk Mat – Pastel 🌈", price: 8.0 },
  { id: 17, name: "Kawaii Rubber Stamp Set 📦", price: 3.9 },
  { id: 18, name: "Gel Pen Metallic Shades ✨", price: 4.2 },
  { id: 19, name: "Cute Photo Frame Memo Board 🖼️", price: 9.0 },
  { id: 20, name: "Pastel Brush Pen Set 🎨", price: 5.8 },
];

export default function ProductList() {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="product-grid">
      {products.map((p) => (
        <div className="product-card" key={p.id}>
          <h3>{p.name}</h3>
          <p>${p.price.toFixed(2)}</p>
          <button className="btn" onClick={() => addToCart(p)}>
            Add to Cart 💕
          </button>
        </div>
      ))}
    </div>
  );
}
