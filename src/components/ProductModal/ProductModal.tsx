import React from "react";
import { Product } from "../../types/product";
import "./ProductModal.css";

interface Props {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductModal: React.FC<Props> = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>✖</button>
        <img src={product.image} alt={product.name} />
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <h3>${product.price}</h3>
        <button onClick={() => console.log(product)} className="add-btn">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductModal;
