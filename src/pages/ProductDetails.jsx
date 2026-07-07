import { useParams } from "react-router-dom";
import products from "../data/products";

const ProductDetails = ({ setCartItems }) => {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-10">

        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-xl shadow-lg"
        />

        <div>
          <h1 className="text-4xl font-bold">
            {product.name}
          </h1>

          <p className="text-yellow-500 text-xl mt-4">
            ⭐ {product.rating}
          </p>

          <p className="text-3xl text-green-700 font-bold mt-4">
            ₹ {product.price}
          </p>

          <p className="text-gray-600 mt-6">
            {product.description}
          </p>

          <button
            onClick={() =>
              setCartItems((prev) => [...prev, product])
            }
            className="mt-8 bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;