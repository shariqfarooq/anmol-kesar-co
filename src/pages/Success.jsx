import { Link } from "react-router-dom";

const Success = () => {
  return (
    <div className="max-w-3xl mx-auto text-center py-24 px-6">
      <h1 className="text-5xl font-bold text-green-700 mb-6">
        🎉 Order Placed Successfully!
      </h1>

      <p className="text-lg text-gray-600 mb-10">
        Thank you for shopping with Saffron Home.
        Your order has been received and is being processed.
      </p>

      <Link
        to="/shop"
        className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default Success;
