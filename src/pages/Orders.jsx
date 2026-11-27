import { useEffect, useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err));
  }, []);
const updateStatus = async (id, status) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/orders/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await response.json();

    alert(data.message);

    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? { ...order, status }
          : order
      )
    );
  } catch (error) {
    console.error(error);
    alert("Error updating status");
  }
};
const deleteOrder = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this order?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/orders/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    alert(data.message);

    setOrders((prev) =>
      prev.filter((order) => order.id !== id)
    );
  } catch (error) {
    console.error(error);
    alert("Error deleting order");
  }
};
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        Customer Orders
      </h1>

      <table className="w-full border-collapse bg-white shadow rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-green-700 text-white">
            <th className="p-3">Action</th>
            <th className="p-3">Order ID</th>
            <th className="p-3">Customer</th>
            <th className="p-3">Phone</th>
            <th className="p-3">Total</th>
            <th className="p-3">Status</th>
            <th className="p-3">Date</th>
          </tr>
        </thead>

       <tbody>
  {orders.map((order) => (
    <tr key={order.id} className="border-b text-center">

      <td className="p-3">{order.id}</td>

      <td className="p-3">{order.customer_name}</td>

      <td className="p-3">{order.phone}</td>

      <td className="p-3">₹{order.total}</td>

      <td className="p-3">
        <select
          value={order.status}
          onChange={(e) =>
            updateStatus(order.id, e.target.value)
          }
          className="border rounded px-2 py-1"
        >
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </td>

      <td className="p-3">
        {new Date(order.created_at).toLocaleDateString()}
      </td>

      <td className="p-3">
        <button
          onClick={() => deleteOrder(order.id)}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Delete
        </button>
      </td>

    </tr>
  ))}
</tbody>
      </table>
    </div>
  );
};

export default Orders;