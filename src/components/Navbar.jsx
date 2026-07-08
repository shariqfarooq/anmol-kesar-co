import { NavLink } from "react-router-dom";
import {
  FaShoppingCart,
  FaSearch,
  FaUser,
  FaHeart,
} from "react-icons/fa";
import logo from "../assets/logo.png";


const Navbar = ({cartItems, wishlist }) => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div>
            
              <img src={logo} alt="logo"className="w-80 h-50 justify-between pt-10 pr-20"/>
            {/* <p className="text-xs text-gray-500">
              Premium Dry Fruits
            </p> */}
          </div>

          {/* Menu */}
          <ul className="hidden md:flex items-center gap-8 font-medium">

            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-green-700 font-bold" : "hover:text-green-700"
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  isActive ? "text-green-700 font-bold" : "hover:text-green-700"
                }
              >
                Shop
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  isActive ? "text-green-700 font-bold" : "hover:text-green-700"
                }
              >
                Categories
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/giftpacks"
                className={({ isActive }) =>
                  isActive ? "text-green-700 font-bold" : "hover:text-green-700"
                }
              >
                Gift Packs
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "text-green-700 font-bold" : "hover:text-green-700"
                }
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "text-green-700 font-bold" : "hover:text-green-700"
                }
              >
                Contact
              </NavLink>
            </li>

          </ul>

          {/* Icons */}
          <div className="flex items-center gap-5">

            <FaSearch className="text-xl cursor-pointer hover:text-green-700" />

            <FaUser className="text-xl cursor-pointer hover:text-green-700" />
<NavLink to="/wishlist" className="relative cursor-pointer">
  <FaHeart className="text-xl hover:text-red-500" />

  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs px-1">
    {wishlist.length}
  </span>
</NavLink>
            <NavLink to="/cart" className="relative cursor-pointer">
  <FaShoppingCart className="text-xl hover:text-green-700" />

  <span className="absolute -top-2 -right-2 bg-green-700 text-white rounded-full text-xs px-1">
    {cartItems.length}
  </span>
</NavLink>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;