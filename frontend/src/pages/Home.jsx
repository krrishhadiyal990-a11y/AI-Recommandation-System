import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const token = localStorage.getItem("token");

  return (
    <div className="home-container">
      <div className="home-card">

        <h1>🤖 AI Recommendation System</h1>

        <p>
          Discover personalized products based on your behavior,
          likes, views, and interests using AI-based ranking system.
        </p>

        <div className="home-buttons">

          {token ? (
            <>
              <Link to="/products" className="btn primary">
                🛍️ View Products
              </Link>

              <Link to="/recommendations" className="btn secondary">
                🔥 My Recommendations
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="btn primary">
                🔐 Login
              </Link>

              <Link to="/register" className="btn secondary">
                📝 Register
              </Link>
            </>
          )}

        </div>

      </div>
    </div>
  );
}

export default Home;