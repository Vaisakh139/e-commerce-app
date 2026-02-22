import React, { useContext } from "react";
import { Product } from "../../types/product";
import "./ProductCard.css";
import { UserContext } from "../../context/UserContext";

interface Props {
  product : Product;
  onViewDetails: (productId: number) => void;
  onAddToCart: (product: Product, userId: number) => void;
}

const ProductCard: React.FC<Props> = ({ product, onViewDetails, onAddToCart }) => {
  const userContext = useContext(UserContext);
  if (!userContext) return null;
  const { user } = userContext;
  return (
    <div className="product-card">
      {/* Clicking image or name opens details */}
      <div onClick={() => onViewDetails(product.id)} className="product-info">
        <img src={product.image} alt={product.name} />
        <h3>{product.name}</h3>
        <p>${product.price}</p>
      </div>

      {/* Separate buttons so they don’t trigger modal */}
      <div className="product-actions">
        <button className="buy-btn" onClick={() => alert("Proceed to Buy flow!")}>
          Buy
        </button>
        <button className="cart-btn" onClick={() => onAddToCart(product, user?.id ?? 0)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
