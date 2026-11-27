import { NavLink, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaSearch,
  FaUser,
  FaHeart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useState } from "react";
import logo from "../assets/logo.png";

const Navbar = ({
  cartItems,
  wishlist,
  search,
  setSearch,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 relative">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20 gap-8">

          {/* Logo */}
          <NavLink to="/">
            <img
              src={logo}
              alt="Saffron Home"
              className="h-14 w-auto"
            />
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-6 font-medium text-gray-700">

            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-green-700 font-bold"
                    : "hover:text-green-700 transition"
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  isActive
                    ? "text-green-700 font-bold"
                    : "hover:text-green-700 transition"
                }
              >
                Shop
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "text-green-700 font-bold"
                    : "hover:text-green-700 transition"
                }
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? "text-green-700 font-bold"
                    : "hover:text-green-700 transition"
                }
              >
                Contact
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/orders"
                className={({ isActive }) =>
                  isActive
                    ? "text-green-700 font-bold"
                    : "hover:text-green-700 transition"
                }
              >
                My Orders
              </NavLink>
            </li>

          </ul>

          {/* Search */}
          <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 w-80">
            <FaSearch className="text-gray-500 mr-2" />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  navigate("/shop");
                }
              }}
              className="bg-transparent outline-none w-full"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3">

            {/* Profile */}
            <NavLink
              to="/dashboard/profile"
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <FaUser className="text-xl" />
            </NavLink>

            {/* Wishlist */}
            <NavLink
              to="/dashboard/wishlist"
              className="relative p-2 rounded-full hover:bg-gray-100 transition"
            >
              <FaHeart className="text-xl hover:text-red-500" />

              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </NavLink>

            {/* Cart */}
            <NavLink
              to="/cart"
              className="relative p-2 rounded-full hover:bg-gray-100 transition"
            >
              <FaShoppingCart className="text-xl hover:text-green-700" />

              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-700 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </NavLink>

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <button onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? (
                  <FaTimes className="text-2xl" />
                ) : (
                  <FaBars className="text-2xl" />
                )}
              </button>
            </div>

          </div>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <ul className="lg:hidden flex flex-col gap-4 py-5 font-medium border-t">

            <li>
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/shop" onClick={() => setMenuOpen(false)}>
                Shop
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" onClick={() => setMenuOpen(false)}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
                Contact
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/orders"
                onClick={() => setMenuOpen(false)}
              >
                My Orders
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/wishlist"
                onClick={() => setMenuOpen(false)}
              >
                Wishlist
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/profile"
                onClick={() => setMenuOpen(false)}
              >
                My Profile
              </NavLink>
            </li>

            <li>
              <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
                Cart
              </NavLink>
            </li>

          </ul>
        )}

      </div>
    </nav>
  );
};

export default Navbar;