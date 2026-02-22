import React, { useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";
import "./Profile.css";
import { useNavigate } from "react-router-dom";
import Home from "../Home/Home";

const Profile: React.FC = () => {
  const userContext = useContext(UserContext);
  const [showSidebar, setShowSidebar] = useState(false);
  const navigate = useNavigate();

  if (!userContext) return null;
  const { user, logout } = userContext;

  if (!user) return <p>Please log in to view your profile.</p>;

  return (
    <div className="profile-container">

      {/* Slide Toggle Button */}
      <button
        className="sidebar-toggle"
        onClick={() => setShowSidebar(!showSidebar)}
      >
        ☰ Profile
      </button>

      {/* Sidebar */}
      <div className={`sidebar ${showSidebar ? "open" : ""}`}>
        <h3>User Details</h3>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Address:</strong> {user.address}</p>
        <p><strong>Phone:</strong> {user.phone}</p>

        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      {/* Main content */}
      <div className="profile-main">
        <h2>Products</h2>

        {/* Filters */}
        <div className="filters">
          <select>
            <option>All Categories</option>
            <option>Electronics</option>
            <option>Clothing</option>
            <option>Gadgets</option>
          </select>

          <select>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>

          <button 
            className="cart-btn"
            onClick={() => navigate("/profile/cart")}
          >
            Go to Cart 🛒
          </button>
        </div>

        {/* Product grid */}
        {/* <div className="product-grid">
          {[1, 2, 3, 4, 5].map((p) => (
            <div className="product-card" key={p}>
              <img src="https://via.placeholder.com/150" alt="" />
              <h4>Product {p}</h4>
              <p>₹{p * 499}</p>
              <button>Add to Cart</button>
            </div>
          ))}
        </div> */}
        <Home />
      </div>
    </div>
  );
};

export default Profile;
