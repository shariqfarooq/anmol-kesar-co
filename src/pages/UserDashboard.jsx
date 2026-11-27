import { Link, Outlet } from "react-router-dom";
import {
  FaUser,
  FaHeart,
  FaBox,
  FaLock,
  FaHome,
  FaSignOutAlt,
} from "react-icons/fa";

const UserDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <div className="w-72 bg-green-800 text-white p-6">

        <h2 className="text-3xl font-bold mb-10">
          My Account
        </h2>

        <div className="mb-8">
          <p className="font-semibold text-lg">
            Welcome,
          </p>

          <p>{user?.name}</p>
        </div>

        <nav className="space-y-4">

          <Link
            to="/dashboard/home"
            className="flex items-center gap-3 hover:text-yellow-300"
          >
            <FaHome />
            Dashboard
          </Link>

          <Link
            to="/dashboard/profile"
            className="flex items-center gap-3 hover:text-yellow-300"
          >
            <FaUser />
            My Profile
          </Link>

          <Link
            to="/dashboard/wishlist"
            className="flex items-center gap-3 hover:text-yellow-300"
          >
            <FaHeart />
            Wishlist
          </Link>

          <Link
            to="/dashboard/orders"
            className="flex items-center gap-3 hover:text-yellow-300"
          >
            <FaBox />
            My Orders
          </Link>

          <Link
            to="/dashboard/change-password"
            className="flex items-center gap-3 hover:text-yellow-300"
          >
            <FaLock />
            Change Password
          </Link>

          <Link
            to="/logout"
            className="flex items-center gap-3 hover:text-yellow-300"
          >
            <FaSignOutAlt />
            Logout
          </Link>

        </nav>
      </div>

      {/* Page Content */}
      <div className="flex-1 p-10">
        <Outlet />
      </div>

    </div>
  );
};

export default UserDashboard;