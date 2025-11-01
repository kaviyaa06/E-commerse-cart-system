import React, { useEffect, useState } from "react";

export default function SplashScreen() {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`splash-screen ${fadeOut ? "fade-out" : ""}`}>
      <h1 className="splash-title">✨ Welcome to Cute Stationery Shop ✨</h1>
      <p className="splash-sub">Loading cuteness... 💖</p>
    </div>
  );
}
