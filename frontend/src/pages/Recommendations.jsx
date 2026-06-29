import { useEffect, useState } from "react";
import axios from "axios";
import "./Recommendations.css";

function Recommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/recommend",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRecommendations(res.data);
    } catch (error) {
      console.log("Recommendation Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <h2
        style={{
          color: "white",
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        Loading Recommendations...
      </h2>
    );
  }

  return (
    <div className="rec-container">
      <h1>🧠 Recommended For You</h1>

      {recommendations.length === 0 ? (
        <h2
          style={{
            color: "white",
            textAlign: "center",
          }}
        >
          No Recommendations Yet 😔
        </h2>
      ) : (
        <div className="rec-grid">
          {recommendations.map((item) => (
            <div
              key={item.product._id}
              className="rec-card"
            >
              {item.product.image && (
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="rec-img"
                />
              )}

              <h2>{item.product.title}</h2>

              <p>📂 {item.product.category}</p>

              <p>💰 ₹{item.product.price}</p>

              <p>⭐ {item.product.rating}</p>

              <p>{item.product.description}</p>

              <div className="score">
                AI Score : {item.score}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Recommendations;