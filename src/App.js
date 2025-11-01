import React, { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CheckoutForm from "./components/CheckoutForm";
import SplashScreen from "./components/SplashScreen";
import "./styles/style.css"; // 🌸 import your cute CSS

export default function App() {
  const [loading, setLoading] = useState(true);

  // 🌸 Show splash screen for a few seconds
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <SplashScreen />;

  return (
    <div>
      {/* ☁️ Floating Hearts & Clouds Animation */}
      <div className="floating-bg">
        <div className="heart" style={{ left: "10%", animationDelay: "0s" }}>💖</div>
        <div className="heart" style={{ left: "30%", animationDelay: "3s" }}>💗</div>
        <div className="heart" style={{ left: "60%", animationDelay: "6s" }}>💞</div>
        <div className="cloud" style={{ left: "20%", animationDelay: "1s" }}>☁️</div>
        <div className="cloud" style={{ left: "50%", animationDelay: "4s" }}>☁️</div>
        <div className="cloud" style={{ left: "80%", animationDelay: "7s" }}>☁️</div>
      </div>

      {/* 🌸 Title */}
      <h1>🎀 Cute Stationery Shop 🎀</h1>

      {/* 🎶 Soft Background Music (optional) */}
      <audio autoPlay loop>
        <source src="/music.mp3" type="audio/mp3" />
      </audio>

      {/* 🛍 Components */}
      <ProductList />
      <Cart />
      <CheckoutForm />
    </div>
  );
}
