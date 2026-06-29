import { useEffect, useState } from "react";
import axios from "axios";
import "./Product.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );

      setProducts(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/interactions",
        {
          productId,
          action: "like",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("❤️ Liked Successfully");
    } catch (err) {
      console.log(err);
    }
  };

  const handleView = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/interactions",
        {
          productId,
          action: "view",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (err) {
      console.log(err);
    }
  };

  const addToCart = (product) => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert("🛒 Added To Cart");
  };

  if (loading) {
    return (
      <h2 className="loading">
        Loading Products...
      </h2>
    );
  }

  const filteredProducts = products.filter((p) => {
    const searchText = search.trim().toLowerCase();

    const searchableText = `
      ${p.title || ""}
      ${p.name || ""}
      ${p.category || ""}
      ${p.description || ""}
      ${(p.tags || []).join(" ")}
    `.toLowerCase();

    const matchesSearch =
      searchText === "" ||
      searchableText.includes(searchText);

    const matchesCategory =
      category === "All" ||
      p.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-container">
      <h1>🔥 Products Collection</h1>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search Products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      {/* Category Filter */}
      <div className="filter-box">
        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="All">
            All Categories
          </option>
          <option value="Laptop">
            Laptop
          </option>
          <option value="Mobile">
            Mobile
          </option>
          <option value="Gaming">
            Gaming
          </option>
          <option value="Camera">
            Camera
          </option>
          <option value="Tablet">
            Tablet
          </option>
          <option value="Accessories">
            Accessories
          </option>
          <option value="Headphones">
            Headphones
          </option>
          <option value="Smartwatch">
            Smartwatch
          </option>
          <option value="Monitor">
            Monitor
          </option>
        </select>
      </div>

      <p className="result-count">
        Found {filteredProducts.length} Products
      </p>

      {filteredProducts.length === 0 ? (
        <h2 className="empty">
          No Products Found 😔
        </h2>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((p) => (
            <div
              key={p._id}
              className="product-card"
              onMouseEnter={() =>
                handleView(p._id)
              }
            >
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.title}
                  className="product-img"
                />
              ) : (
                <div className="dummy-image">
                  📦
                </div>
              )}

              <h2>{p.title}</h2>

              <p>📂 {p.category}</p>

              <p className="price">
                ₹{p.price}
              </p>

              <p className="rating">
                ⭐ {p.rating}
              </p>

              <p>{p.description}</p>

              <div className="btn-group">
                <button
                  onClick={() =>
                    handleLike(p._id)
                  }
                >
                  ❤️ Like
                </button>

                <button
                  className="cart-btn"
                  onClick={() =>
                    addToCart(p)
                  }
                >
                  🛒 Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;