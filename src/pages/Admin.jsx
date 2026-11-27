import ProductTable from "../components/ProductTable";
import { Link, useNavigate } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully");

    navigate("/login");
  };

  return (
    <div className="flex-1 p-8 bg-gray-100">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 mb-8 flex-wrap">

        <Link
          to="/admin/dashboard"
          className="bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/orders"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
        >
          View Orders
        </Link>

        <Link
          to="/admin/add-product"
          className="bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800"
        >
          + Add Product
        </Link>

      </div>

      {/* Products Table */}
      <ProductTable />

    </div>
  );
};

export default Admin;