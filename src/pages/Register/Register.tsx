import React, { useState } from "react";
import "./Register.css";
// import { UserContext } from "../../context/UserContext";
import { UserRegister } from "../../types/user";
import { register } from "../../services/RegisterService";

const Register: React.FC = () => {
  // const userContext = useContext(UserContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState(0);
  const [password, setPassword] = useState("");

  // if (!userContext) return null;
  // const { register } = userContext;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userData: UserRegister = { name, email , address , phone, password};
    register(userData);
    alert("Registered successfully!");
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Register</h2>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(Number(e.target.value))}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Register</button>
        <div className="links">
          <a href="/login">Already have an account?</a>
        </div>
      </form>
    </div>
  );
};

export default Register;
