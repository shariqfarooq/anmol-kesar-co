import { useEffect, useState } from "react";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
const [orderItems, setOrderItems] = useState({});

  const fetchOrders = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/orders");
    const data = await res.json();

    setOrders(data);

    const items = {};

    for (const order of data) {
      const itemRes = await fetch(
        `http://localhost:5000/api/order-items/${order.id}`
      );

      items[order.id] = await itemRes.json();
    }

    setOrderItems(items);
  } catch (error) {
    console.error(error);
  }
};
  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        Manage Orders
      </h1>

      <table className="w-full border">
        <thead className="bg-green-700 text-white">
          <tr>
            <th className="p-3">Order ID</th>
            <th className="p-3">Customer</th>
            <th className="p-3">Total</th>
            <th className="p-3">Status</th>
            <th className="p-3">Change Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b">
              <td className="p-3">{order.id}</td>

              <td className="p-3">
                {order.customer_name}
              </td>
              <div className="mt-2 text-sm text-gray-600">
  <strong>Products:</strong>

  {orderItems[order.id]?.map((item) => (
    <div key={item.id}>
      • {item.product_name} × {item.quantity}
    </div>
  ))}
</div>

              <td className="p-3">
                ₹{order.total}v
              </td>

             <td className="p-3">
  <span
    className={`px-3 py-1 rounded-full text-white text-sm font-semibold
      ${
        order.status === "Pending"
          ? "bg-yellow-500"
          : order.status === "Processing"
          ? "bg-blue-500"
          : order.status === "Shipped"
          ? "bg-purple-600"
          : order.status === "Delivered"
          ? "bg-green-600"
          : "bg-red-600"
      }`}
  >
    {order.status}
  </span>
</td>

              <td className="p-3">
           <select
  value={order.status}
  onChange={(e) => updateStatus(order.id, e.target.value)}
  className="border rounded-lg px-3 py-2"
>
  <option value="Pending">Pending</option>
  <option value="Processing">Processing</option>
  <option value="Shipped">Shipped</option>
  <option value="Delivered">Delivered</option>
  <option value="Cancelled">Cancelled</option>
</select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrders;