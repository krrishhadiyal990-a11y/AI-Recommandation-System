import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("cart");
    navigate("/");
  };

  if (!token) return null;

  return (
    <nav className="navbar">
      <div className="logo">
        🤖 <span>AI Recommend</span>
      </div>

      <div className="nav-links">
        <Link to="/home">🏠 Home</Link>
        <Link to="/products">📦 Products</Link>
        <Link to="/cart">🛒 Cart</Link>
        <Link to="/orders">📦 Orders</Link>
        <Link to="/profile">👤 Profile</Link>

        <button onClick={handleLogout} className="logout-btn">
          🚪 Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;