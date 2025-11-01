import React, { useState, useEffect} from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, doc, setDoc } from "firebase/firestore";
import ShoppingCart from "./components/ShoppingCart";
import ProductCard from "./components/ProductCard";
import { CartProvider, useCart } from "./context/CartContext";


// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyALahapMTW7v40YJda35pXbrq1SCUroy8s",
  authDomain: "ecom-150c4.firebaseapp.com",
  projectId: "ecom-150c4",
  storageBucket: "ecom-150c4.firebasestorage.app",
  messagingSenderId: "527270263815",
  appId: "1:527270263815:web:d8b7a9981031cd53bebea2",
  measurementId: "G-BEERPYGCJS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// TypeScript interface 
//this is the structure for a product

export interface Product {
  id: string; 
  name: string;
  price: number;
  description: string;
  imageUrl: string;   
}

//this is for an item in the cart
export interface CartItem {
  id: string;
  quantity: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Product 1",
    price: 29.99,
    description: "Description for Product 1",
    imageUrl: "https://via.placeholder.com/150"
  },
  {
    id: "2",
    name: "Product 2",
    price: 49.99,
    description: "Description for Product 2",
    imageUrl: "https://www.google.com/url?sa=i&url=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2Fsport-car&psig=AOvVaw016hbYuMzd7SvMiILLMyxr&ust=1762047107806000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCNiDlY_mz5ADFQAAAAAdAAAAABAE"
  },
  {
    id: "3",
    name: "Product 3",
    price: 19.99,
    description: "Description for Product 3",
    imageUrl: "https://via.placeholder.com/150"
  }
];

//initial data for products
const initializeProductsInFirestoreData = async () => {
  try {
    const productsCollectionRef = collection(db, "products");
    const snapshot = await getDocs(productsCollectionRef);

    if (snapshot.empty) {
      console.log("Populating initial products in Firestore...");
      for (const product of initialProducts) {
        await setDoc(doc(db, "products", product.id), product);
      }

    }
  } catch (error) {
    console.error("Error initializing products in Firestore: ", error);
  }
};

// call the initializer (function name must match)
initializeProductsInFirestoreData();

// Cart functionality will be implemented in the ECommerceApp component

// Main App Component
const ECommerceApp: React.FC = () => {
  // State: holds all available products, typed as an array of Product interfaces
  const [products, setProducts] = useState<Product[]>([]);

  //handling ui feedback
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Get cart functions from context
  const { cartItems, handleAddToCart: addToCart, handleRemoveFromCart: removeFromCart, handleDecreaseQuantity: updateQuantity } = useCart();
  // useEffect hook: fetch data from firestore once on load
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const productsCollectionRef = collection(db, "products");
        const productSnapshot = await getDocs(productsCollectionRef);

        //map the database documents to our typescript interface (product[])
        const productsList: Product[] = productSnapshot.docs.map(doc => ({...(doc.data() as Product), id: doc.id}));
        setProducts(productsList);
        setError(null);
      }catch (error) {
        console.error("Error fetching products: ", error);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // temporary render
  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased p-4">
      <div className="max-w-7xl mx-auto">
        <header className="py-6 border-b border-gray-200">
          <h1 className="text-4xl font-extrabold text-indigo-600 tracking-tight">
            Coffee & Co. Store
          </h1>
          <div className="mt-2 text-sm text-gray-600">
            Cart items: {cartItems.reduce((sum: number, it: CartItem) => sum + it.quantity, 0)}
          </div>
        </header>
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Column 1 & 2 (Product Display) */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Featured Blends & Gear
            </h2>

            {/* Displaying Loading/Error State */}
            {loading && (
              <div className="text-center p-12 text-lg text-gray-500">
                <div className="animate-spin inline-block w-8 h-8 border-4 border-t-4 border-indigo-200 border-t-indigo-600 rounded-full mb-4"></div>
                <p>Loading products from the database...</p>
              </div>
            )}
            {error && (
              <p className="text-center text-lg text-red-500 font-medium p-12 bg-red-50 rounded-lg border border-red-200">{error}</p>
            )}

            {/* Product List Grid (Uses ProductCard) */}
            {!loading && products.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            )}
          </div>
          
          {/* Column 3 (Shopping Cart Display) */}
          <div className="lg:col-span-1">
            <ShoppingCart 
              cartItems={cartItems}
              onRemoveItem={removeFromCart}
              onUpdateQuantity={updateQuantity}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

// Wrap the app with CartProvider
const App: React.FC = () => (
  <CartProvider>
    <ECommerceApp />
  </CartProvider>
);

export default App;