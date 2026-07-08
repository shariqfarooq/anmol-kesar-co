import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Checkout = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = () => {
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.address
    ) {
      alert("Please fill all fields.");
      return;
    }

    setCartItems([]);
    localStorage.removeItem("cart");

    navigate("/success");
  };

  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        <div className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            name="address"
            placeholder="Shipping Address"
            rows="4"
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

        <div className="bg-gray-100 rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between mb-3"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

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