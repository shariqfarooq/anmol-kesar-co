import { useState, useEffect} from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";

function App() {
  const [cartItems, setCartItems] = useState(()=>{
      const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
  });
  useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
}, [cartItems]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            cartItems={cartItems}
            setCartItems={setCartItems}
          />
        }
      />

      <Route
  path="/shop"
  element={
    <Shop
      setCartItems={setCartItems}
    />
  }
/>

      <Route
  path="/cart"
  element={<Cart cartItems={cartItems}
  setCartItems = {setCartItems} />}
/>

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />
      <Route
  path="/product/:id"
  element={
    <ProductDetails
      cartItems={cartItems}
      setCartItems={setCartItems}
    />
  }
/>
    </Routes>
    
  );
}

export default App;