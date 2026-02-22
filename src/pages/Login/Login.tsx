import React, { useState, useContext } from "react";
import "./Login.css";
import { UserContext } from "../../context/UserContext";
import { User } from "../../types/user";
import { loginUser } from "../../services/authService"; // ⬅️ New import

const Login: React.FC = () => {
  const userContext = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!userContext) return null;
  const { login } = userContext;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await loginUser({ email, password });

      if (response && response.token) {
        localStorage.setItem("token", response.token);

        // Optionally fetch user info here using another endpoint if needed
        const userData: User = response.user; 

        login(userData);
      } else {
        setError("Invalid credentials");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>

        {error && <p className="error">{error}</p>}

        <div className="links">
          <a href="/register">Register</a>
          <a href="/forgot-password">Forgot Password?</a>
        </div>
      </form>
    </div>
  );
};

export default Login;
