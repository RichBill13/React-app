import React from 'react';
// Import the CartItem interface from the App.tsx file
import type { CartItem } from '../App'; 

// 1. Define the props interface for the ShoppingCart component
interface ShoppingCartProps {
  cartItems: CartItem[]; // It receives the list of items currently in the cart
  onRemoveItem: (itemId: string) => void; // Callback to remove an item
  onUpdateQuantity: (itemId: string, newQuantity: number) => void; // Callback to update quantity
}

// 2. Define the ShoppingCart component
const ShoppingCart: React.FC<ShoppingCartProps> = ({ cartItems, onRemoveItem, onUpdateQuantity }) => {
  // Calculate the total price of all items in the cart
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-2xl sticky top-4">
      <h2 className="text-3xl font-extrabold text-gray-900 border-b pb-4 mb-4">
        Your Cart
      </h2>

      {/* Conditional Rendering: Show message if cart is empty */}
      {cartItems.length === 0 ? (
        <p className="text-gray-500 italic p-4 bg-gray-50 rounded-lg">
          Your cart is empty. Add some items!
        </p>
      ) : (
        <>
          {/* List of Cart Items */}
          <ul className="space-y-4">
            {cartItems.map(item => (
              <li key={item.id} className="flex justify-between items-center border-b pb-2 last:border-b-0">
                <div className="flex flex-col">
                  <span className="text-lg font-medium text-gray-800">{item.name}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="px-2 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded"
                      title="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="text-sm text-gray-500 min-w-[3ch] text-center">
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="px-2 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded"
                      title="Increase quantity"
                    >
                      +
                    </button>
                    <span className="text-sm text-gray-500 ml-2">
                      x ${item.price.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-lg font-bold text-indigo-600">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-sm text-red-500 hover:text-red-700"
                    title="Remove from cart"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          
          {/* Cart Total */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total:</span>
              <span className="text-indigo-700">${cartTotal.toFixed(2)}</span>
            </div>
            
            {/* Checkout Button */}
            <button className="w-full mt-4 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition duration-200" disabled>
              Proceed to Checkout (Disabled)
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ShoppingCart;