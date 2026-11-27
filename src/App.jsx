import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import ForgotPassword from "./pages/ForgotPassword";

import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import ChangePassword from "./pages/ChangePassword";
import MyOrders from "./pages/MyOrders";

import UserDashboard from "./pages/UserDashboard";
import UserHome from "./pages/UserHome";

// Admin Pages
import Admin from "./pages/Admin";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

// Components
import Layout from "./components/Layout";
import UserRoute from "./components/UserRoute";
import AdminRoute from "./components/AdminRoute";


function App() {
  const [wishlist, setWishlist] = useState([]);

  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    fetch(`http://localhost:5000/api/wishlist/${user.id}`)
      .then((res) => res.json())
      .then((data) => setWishlist(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <Routes>

      {/* ================= Layout (Navbar) ================= */}

      <Route
        element={
          <Layout
            cartItems={cartItems}
            wishlist={wishlist}
            search={search}
            setSearch={setSearch}
          />
        }
      >

        {/* Home */}
        <Route
          path="/"
          element={
            <Home
              setCartItems={setCartItems}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />

        {/* Shop */}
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

        {/* Product Details */}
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

        {/* Cart */}
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        {/* Checkout */}
        <Route
          path="/checkout"
          element={
            <Checkout
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        <Route path="/success" element={<Success />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Authentication */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/logout" element={<Logout />} />

        {/* ================= USER DASHBOARD ================= */}

        <Route
          path="/dashboard"
          element={
            <UserRoute>
              <UserDashboard />
            </UserRoute>
          }
        >
          <Route index element={<UserHome />} />

          <Route path="home" element={<UserHome />} />

          <Route
            path="wishlist"
            element={
              <Wishlist
                wishlist={wishlist}
                setWishlist={setWishlist}
                setCartItems={setCartItems}
              />
            }
          />

          <Route path="profile" element={<Profile />} />

          <Route
            path="edit-profile"
            element={<EditProfile />}
          />

          <Route
            path="change-password"
            element={<ChangePassword />}
          />

          <Route
            path="orders"
            element={<MyOrders />}
          />
        </Route>
      </Route>

      {/* ================= ADMIN ================= */}

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <Admin />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/orders"
        element={
          <AdminRoute>
            <Orders />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/add-product"
        element={
          <AdminRoute>
            <AddProduct />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/edit-product/:id"
        element={
          <AdminRoute>
            <EditProduct />
          </AdminRoute>
        }
      />

    </Routes>
  );
}

export default App;