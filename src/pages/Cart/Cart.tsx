import React, { useContext, useEffect, useState } from "react";
import "./Cart.css";
import { UserContext } from "../../context/UserContext";
import { getcartItems } from "../../services/CartService";
import { selecteCarts } from "../../types/cart";

const Cart: React.FC = () => {
  const userContext = useContext(UserContext);
  const [cartItems, setCartItems] = useState<selecteCarts[]>([]);

  if (!userContext) return null;
  const { user } = userContext;

  // Fetch cart from backend
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    const loadCart = async () => {
      if (user?.id) {
        const items = await getcartItems(user.id);
        if (items) {
          setCartItems(items);
        }
      }
    };

    loadCart();
  }, [user]);

  // Calculate total
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * (1 || 1),
    0
  );

  console.log(cartItems)

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-text">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.cartId}>
                <img
                  src={item.product.image || "https://via.placeholder.com/80"}
                  alt=''
                  className="cart-img"
                />

                <div className="cart-details">
                  <h3>{item.product.name}</h3>
                  <p className="price">₹{item.product.price}</p>
                  <span className="qty">Qty: {1 || 1}</span>
                </div>

                {/* Remove button will be implemented later */}
                <button className="remove-btn">
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: ₹{total}</h3>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
