import { Link } from "react-router-dom";
import {
  FaBox,
  FaHeart,
  FaUser,
} from "react-icons/fa";

const UserHome = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        Welcome, {user?.name}
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {/* Orders Card */}
        <Link
          to="/dashboard/orders"
          className="bg-white rounded-xl shadow p-6 hover:shadow-xl transition block"
        >
          <FaBox className="text-4xl text-green-700 mb-3" />

          <h2 className="text-xl font-bold">
            Orders
          </h2>

          <p className="text-gray-500">
            View all your orders
          </p>
        </Link>

        {/* Wishlist Card */}
        <Link
          to="/dashboard/wishlist"
          className="bg-white rounded-xl shadow p-6 hover:shadow-xl transition block"
        >
          <FaHeart className="text-4xl text-red-500 mb-3" />

          <h2 className="text-xl font-bold">
            Wishlist
          </h2>

          <p className="text-gray-500">
            Save your favourite products
          </p>
        </Link>

        {/* Profile Card */}
        <Link
          to="/dashboard/profile"
          className="bg-white rounded-xl shadow p-6 hover:shadow-xl transition block"
        >
          <FaUser className="text-4xl text-blue-600 mb-3" />

          <h2 className="text-xl font-bold">
            Profile
          </h2>

          <p className="text-gray-500">
            Manage your account
          </p>
        </Link>

      </div>
    </div>
  );
};

export default UserHome;