import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Checkout = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
  });

  const totalPrice = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async () => {
    if (!user) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.address
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user.id,
            customer_name: form.name,
            email: form.email,
            phone: form.phone,
            address: form.address,
            total: totalPrice,
            items: cartItems,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);

        setCartItems([]);
        localStorage.removeItem("cart");

        navigate("/success");
      } else {
        alert(data.message || "Failed to place order.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Shipping Form */}
        <div className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            name="address"
            placeholder="Shipping Address"
            rows="4"
            value={form.address}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <button
            onClick={placeOrder}
            className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800"
          >
            Place Order
          </button>

        </div>

        {/* Order Summary */}
        <div className="bg-gray-100 rounded-xl p-6">

          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between mb-3"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{Number(item.price) * item.quantity}
                </span>
              </div>
            ))
          )}

          <hr className="my-5" />

          <h2 className="text-2xl font-bold text-green-700">
            Total: ₹{totalPrice}
          </h2>

        </div>

      </div>
    </div>
  );
};

export default Checkout;