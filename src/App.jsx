import AddProduct from "./pages/AddProduct";
import { useState, useEffect} from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Admin from "./pages/Admin";
import EditProduct from "./pages/EditProduct";

function App() {
  const [wishlist, setWishlist] = useState(() => {
  const savedWishlist = localStorage.getItem("wishlist");
  return savedWishlist ? JSON.parse(savedWishlist) : [];
});
  const [cartItems, setCartItems] = useState(()=>{
      const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
  });
  const [search, setSearch] = useState("");
  useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
}, [cartItems]);
useEffect(() => {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}, [wishlist]);

  return (
    
    <Routes>
      <Route
        path="/"
        element={
   <Home
  cartItems={cartItems}
  setCartItems={setCartItems}
  wishlist={wishlist}
  setWishlist={setWishlist}
  search={search}
  setSearch={setSearch}
/>
        }
      />

<Route
  path="/shop"
  element={
  <Shop
  search={search}
  setSearch={setSearch}
  setCartItems={setCartItems}
  wishlist={wishlist}
  setWishlist={setWishlist}
/>
  }
/>

      <Route
  path="/cart"
  element={<Cart cartItems={cartItems}
  setCartItems = {setCartItems} />}
/>
<Route
  path="/checkout"
  element={
    <Checkout
      cartItems={cartItems}
      setCartItems={setCartItems}
    />
  }
/>

<Route
  path="/success"
  element={<Success />}
/>

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />
      <Route
  path="/product/:id"
  element={
  <ProductDetails
  cartItems={cartItems}
  setCartItems={setCartItems}
  wishlist={wishlist}
  setWishlist={setWishlist}
/>
  }
/>
<Route
  path="/wishlist"
  element={
    <Wishlist
      wishlist={wishlist}
      setWishlist={setWishlist}
      setCartItems={setCartItems}
    />
    
  }
  
/>
<Route path="/admin/add-product" element={<AddProduct />} />
<Route path="/admin" element={<Admin />} />
<Route
  path="/admin/edit-product/:id"
  element={<EditProduct />}
/>
    </Routes>
    
    
  );
}

export default App;