import { useEffect, useState } from "react";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard")
      .then((res) => res.json())
      .then((data) => setDashboard(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-gray-500 text-lg">
            Total Products
          </h2>

          <p className="text-4xl font-bold text-green-700 mt-4">
            {dashboard.totalProducts}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-gray-500 text-lg">
            Total Orders
          </h2>

          <p className="text-4xl font-bold text-blue-600 mt-4">
            {dashboard.totalOrders}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-gray-500 text-lg">
            Total Revenue
          </h2>

          <p className="text-4xl font-bold text-purple-600 mt-4">
            ₹{dashboard.totalRevenue}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-gray-500 text-lg">
            Pending Orders
          </h2>

          <p className="text-4xl font-bold text-red-600 mt-4">
            {dashboard.pendingOrders}
          </p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;