import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      // save token
      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Login Success ✅");

      // 👉 redirect to products page
      navigate("/products");

    } catch (error) {
      console.log(error);
      alert("Login Failed ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>AI Recommendation</h1>

        <p>Welcome back! Login to continue.</p>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={handleLogin}>
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;