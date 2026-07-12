import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import ProductCard from "../components/ProductCard";
import imageMap from "../data/imageMap";

const ProductDetails = ({
  setCartItems,
  wishlist,
  setWishlist,
}) => {
  const { id } = useParams();

  const [products, setProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl text-red-500 font-bold">
          Product not found
        </h2>
      </div>
    );
  }

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-10">

        {/* Product Image */}
        <div>
          <img
            src={imageMap[product.image]}
            alt={product.name}
            className="w-full rounded-xl shadow-lg"
          />
        </div>

        {/* Product Details */}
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

          {/* Quantity */}
          <div className="flex items-center gap-4 mt-8">
            <span className="font-semibold text-lg">
              Quantity:
            </span>

            <button
              onClick={() =>
                setQuantity((prev) => Math.max(1, prev - 1))
              }
              className="w-10 h-10 bg-gray-200 rounded-lg text-xl hover:bg-gray-300"
            >
              -
            </button>

            <span className="w-12 text-center text-xl font-bold">
              {quantity}
            </span>

            <button
              onClick={() =>
                setQuantity((prev) => prev + 1)
              }
              className="w-10 h-10 rounded-lg border border-gray-300 bg-white text-xl font-bold hover:bg-green-700 hover:text-white transition"
            >
              +
            </button>
          </div>

          {/* Add to Cart */}
          <button
            onClick={() => {
              setCartItems((prevItems) => {
                const existingItem = prevItems.find(
                  (item) => item.id === product.id
                );

                if (existingItem) {
                  return prevItems.map((item) =>
                    item.id === product.id
                      ? {
                          ...item,
                          quantity:
                            item.quantity + quantity,
                        }
                      : item
                  );
                }

                return [
                  ...prevItems,
                  {
                    ...product,
                    quantity,
                  },
                ];
              });

              toast.success(
                `${quantity} ${product.name} added to cart!`
              );

              setQuantity(1);
            }}
            className="mt-8 bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-green-700 mb-10">
            You May Also Like
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                setCartItems={setCartItems}
                wishlist={wishlist}
                setWishlist={setWishlist}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;