import React, { useState } from "react";
import { Product } from "../../types/product";
import ProductModal from "../../components/ProductModal/ProductModal";
import { useCart } from "../../hooks/useCart";
import "./Home.css";
import Products from "../Products/Products";
import { getProductById } from "../../services/productService";

const Home: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();


  const product = async (productId: number) => {
    const data = await getProductById(productId);
          setSelectedProduct(data);

    }
  // Open details in popup
  const handleViewDetails = (productId: number) => {
    product(productId)
  };

  // Close popup
  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  // Add to cart from modal
  const handleAddToCartFromModal = (product: Product) => {
    console.log(product);
    alert(`${product.name} added to cart!`);
    setSelectedProduct(null); // close modal after adding
  };

  // Add to cart from product card
  // const handleAddToCartFromCard = (product: Product) => {
  //   addToCart(product);
  //   alert(`${product.name} added to cart!`);
  // };

  return (
    <div className="home-container">
      <h1>Featured Products</h1>
      {/* <div className="product-grid">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onViewDetails={handleViewDetails}
            onAddToCart={handleAddToCartFromCard}  // <-- now separate
          />
        ))}
      </div> */}
        <Products 
            onViewDetails={handleViewDetails}
             />

      <ProductModal
        product={selectedProduct}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCartFromModal}   // <-- special for modal
      />
    </div>
  );
};

export default Home;
