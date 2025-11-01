import React from "react";
import type { Product } from "../App";


// 1. Define the TypeScript interface for the component's PROPS
interface ProductCardProps {
  product: Product; // The card must receive a single object of type Product
  onAddToCart: (product: Product) => void; // Callback when adding to cart
}

// 2. Define the functional component and destructure the props
const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    // Tailwind styling for the individual product box
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 transition duration-300 hover:shadow-xl">
      
      {/* Product Image */}
      <img 
        src={product.imageUrl} 
        alt={product.name} 
        className="w-full h-48 object-cover"
      />

      <div className="p-6">
        {/* Product Name */}
        <h3 className="text-xl font-bold text-gray-900 truncate">
          {product.name}
        </h3>
        
        {/* Product Description */}
        <p className="text-sm text-gray-500 mt-1 h-10 overflow-hidden">
          {product.description}
        </p>

        <div className="mt-4 flex justify-between items-center">
          {/* Product Price */}
          <p className="text-2xl font-extrabold text-indigo-600">
            ${product.price.toFixed(2)}
          </p>
          
          {/* Add to Cart Button */}
          <button 
            onClick={() => onAddToCart(product)}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition duration-150"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;