import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    pincode: "",
    payment: "COD",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    try {
      if (!form.name || !form.address || !form.city || !form.pincode) {
        alert("⚠️ Please fill all fields");
        return;
      }

      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      if (cart.length === 0) {
        alert("Cart is empty 😔");
        return;
      }

      const token = localStorage.getItem("token");

      const totalAmount = cart.reduce(
        (acc, item) => acc + (item.price || 999),
        0
      );

      await axios.post(
        "http://localhost:5000/api/orders",
        {
          items: cart,
          totalAmount,
          address: form.address,
          city: form.city,
          pincode: form.pincode,
          paymentMethod: form.payment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.removeItem("cart");

      alert("✅ Order Placed Successfully!");

      navigate("/home");
    } catch (err) {
      console.log(err);
      alert("❌ Order Failed");
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-card">

        <h1>💳 Checkout</h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
        />

        <select
          name="payment"
          value={form.payment}
          onChange={handleChange}
        >
          <option value="COD">Cash On Delivery</option>
          <option value="UPI">UPI</option>
          <option value="CARD">Credit Card</option>
        </select>

        <button onClick={handlePlaceOrder}>
          Place Order 🚀
        </button>

      </div>
    </div>
  );
}

export default Checkout;