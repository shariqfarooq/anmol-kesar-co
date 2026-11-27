
import { useEffect, useState } from "react";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [orderItems, setOrderItems] = useState({});

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;

    const fetchOrders = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/my-orders/${userId}`
        );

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

          if (!itemRes.ok) {
            throw new Error(`Failed to fetch items for order ${order.id}`);
          }

          items[order.id] = await itemRes.json();
        }

        setOrderItems(items);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    fetchOrders();
  }, [userId]);

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-red-600">
          Please login to view your orders.
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="bg-gray-100 p-8 rounded-lg text-center">
          <h2 className="text-2xl font-semibold">
            No orders found.
          </h2>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border rounded-xl p-6 shadow-sm"
            >
              <div className="flex justify-between">
                <div>
                  <h2 className="text-xl font-bold">
                    Order #{order.id}
                  </h2>

                  <p className="text-gray-600">
                    {new Date(order.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-bold text-green-700 text-xl">
                    ₹{order.total}
                  </p>

                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                    {order.status}
                  </span>
                </div>
              </div>

              <hr className="my-4" />

              <p>
                <strong>Name:</strong> {order.customer_name}
              </p>

              <p>
                <strong>Email:</strong> {order.email}
              </p>

              <p>
                <strong>Phone:</strong> {order.phone}
              </p>

              <p>
                <strong>Address:</strong> {order.address}
              </p>

              <hr className="my-4" />

              <h3 className="font-bold text-lg mb-2">
                Products
              </h3>

              {orderItems[order.id]?.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between border-b py-2"
                >
                  <span>
                    {item.product_name} × {item.quantity}
                  </span>

                  <span>
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
