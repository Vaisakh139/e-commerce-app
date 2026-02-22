import React, { useEffect, useState, useContext } from "react";
import { Product } from "../../types/product";
import { getAllProducts } from "../../services/productService";
import ProductCard from "../../components/ProductCard/ProductCard";
import { CartContext } from "../../context/CartContext";
import "./Products.css"

interface Props{
  onViewDetails: (productId: number) => void;
  // onAddToCart: (product: Product) => void;
}

const Products: React.FC<Props> = ({onViewDetails}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const cartContext = useContext(CartContext);

 

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getAllProducts();
      setProducts(data);
    };
    fetchProducts();
  }, []);

   if (!cartContext) return null;
  const { addToCart } = cartContext;
  


  return (
    <div>
      <h2>Products</h2>
      <div style={{gap: "20px" }} className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onViewDetails={onViewDetails}
            onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default Products;
