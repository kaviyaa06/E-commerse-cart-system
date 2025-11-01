import React, { useState } from "react";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email format"),
  address: z.string().min(5, "Address is required"),
});

export default function CheckoutForm() {
  const [data, setData] = useState({ name: "", email: "", address: "" });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = schema.safeParse(data);
    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach(
        (err) => (fieldErrors[err.path[0]] = err.message)
      );
      setErrors(fieldErrors);
    } else {
      alert("🎀 Order placed successfully! Thank you 💕");
      setData({ name: "", email: "", address: "" });
      setErrors({});
    }
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h2>💖 Checkout</h2>
      <input
        placeholder="Full Name"
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <input
        placeholder="Email Address"
        value={data.email}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <textarea
        placeholder="Shipping Address"
        value={data.address}
        onChange={(e) => setData({ ...data, address: e.target.value })}
      />
      {errors.address && <p className="error">{errors.address}</p>}

      <button type="submit" className="btn">Place Order 🎁</button>
    </form>
  );
}
