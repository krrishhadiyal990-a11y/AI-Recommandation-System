import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(items);
  }, []);

  // ❌ Remove item safely using ID (better than index)
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item._id !== id);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // 🗑 Clear cart
  const clearCart = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  // 💰 Total price
  const totalPrice = cart.reduce(
    (acc, item) => acc + (item.price || 999),
    0
  );

  // 💳 Checkout
  const handleCheckout = () => {
    if (cart.length === 0) return;

    navigate("/checkout");
  };

  return (
    <div className="cart-container">

      <h1 className="cart-title">🛒 My Cart</h1>

      {cart.length === 0 ? (
        <h2 className="empty-cart">Cart is Empty 😔</h2>
      ) : (
        <>
          <div className="cart-top-bar">
            <button className="clear-cart" onClick={clearCart}>
              🗑 Clear Cart
            </button>

            <h3 className="cart-total">
              Total: ₹{totalPrice}
            </h3>
          </div>

          <div className="cart-grid">
            {cart.map((item) => (
              <div key={item._id} className="cart-card">

                {/* IMAGE */}
                <img
                  src={item.image || "https://via.placeholder.com/150"}
                  alt={item.title}
                  className="cart-img"
                />

                {/* INFO */}
                <div className="cart-info">
                  <h3>{item.title || item.name}</h3>
                  <p>📂 {item.category}</p>
                  <p>₹{item.price || 999}</p>
                </div>

                {/* ACTION */}
                <div className="cart-actions">
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item._id)}
                  >
                    ❌ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-section">
            <button
              className="checkout-btn"
              onClick={handleCheckout}
            >
              💳 Proceed To Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;