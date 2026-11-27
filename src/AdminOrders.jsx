
import { useEffect, useState } from "react";



const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [orderItems, setOrderItems] = useState({});

  // Fetch orders and their products
  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/orders");

        if (!res.ok) {
          throw new Error("Failed to fetch orders");
        }

        const data = await res.json();
        setOrders(data);

        const items = {};

        for (const order of data) {
          const itemRes = await fetch(
            `http://localhost:5000/api/order-items/${order.id}`
          );

          if (itemRes.ok) {
            items[order.id] = await itemRes.json();
          } else {
            items[order.id] = [];
          }
        }

        setOrderItems(items);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    loadOrders();
  }, []);

  // Update order status
  const updateStatus = async (orderId, status) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to update order status");
      }

      // Update the displayed status immediately
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? { ...order, status } : order
        )
      );
    } catch (error) {
      console.error("Error updating order:", error);
      alert("Could not update order status. Please check the backend API.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        Manage Orders
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-green-700 text-white">
            <tr>
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Products</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3">Change Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="p-3">{order.id}</td>

                <td className="p-3">{order.customer_name}</td>

                <td className="p-3">
                  {orderItems[order.id]?.length > 0 ? (
                    orderItems[order.id].map((item) => (
                      <div key={item.id} className="text-sm">
                        {item.product_name} × {item.quantity}
                      </div>
                    ))
                  ) : (
                    <span className="text-gray-500">No products</span>
                  )}
                </td>

                <td className="p-3">₹{order.total}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${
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
                    onChange={(e) =>
                      updateStatus(order.id, e.target.value)
                    }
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

            {orders.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="p-6 text-center text-gray-500"
                >
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
