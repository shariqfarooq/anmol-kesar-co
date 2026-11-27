import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import ProductCard from "../components/ProductCard";

const ProductDetails = ({
  setCartItems,
  wishlist,
  setWishlist,
}) => {
  const { id } = useParams();

  const user = JSON.parse(localStorage.getItem("user"));

  const [products, setProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const [reviews, setReviews] = useState([]);

  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    review: "",
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    fetch(`http://localhost:5000/api/reviews/${id}`)
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error(err));
  }, [id]);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-red-500">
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

  const submitReview = async () => {
    if (!user) {
      alert("Please login first.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/reviews",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_id: id,
            user_id: user.id,
            rating: reviewForm.rating,
            review: reviewForm.review,
          }),
        }
      );

      const data = await response.json();

      alert(data.message);

      const updatedReviews = await fetch(
        `http://localhost:5000/api/reviews/${id}`
      );

      setReviews(await updatedReviews.json());

      setReviewForm({
        rating: 5,
        review: "",
      });

    } catch (error) {
      console.error(error);
    }
  };

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      <div className="grid md:grid-cols-2 gap-10">

        {/* Image */}

        <div>
          <img
            src={`http://localhost:5000/images/${product.image}`}
            alt={product.name}
            className="w-full rounded-xl shadow-lg"
          />
        </div>

        {/* Details */}

        <div>

          <h1 className="text-4xl font-bold">
            {product.name}
          </h1>

          <p className="text-yellow-500 text-xl mt-3">
            ⭐ {product.rating}
          </p>

          <p className="text-3xl text-green-700 font-bold mt-4">
            ₹ {product.price}
          </p>

          <p className="text-gray-600 mt-6">
            {product.description}
          </p>

          <div className="flex items-center gap-4 mt-8">

            <span className="font-semibold">
              Quantity
            </span>

            <button
              onClick={() =>
                setQuantity((prev) =>
                  Math.max(1, prev - 1)
                )
              }
              className="bg-gray-200 w-10 h-10 rounded"
            >
              -
            </button>

            <span className="text-xl font-bold">
              {quantity}
            </span>

            <button
              onClick={() =>
                setQuantity((prev) => prev + 1)
              }
              className="bg-gray-200 w-10 h-10 rounded"
            >
              +
            </button>

          </div>

          <div className="flex gap-4 mt-8">

            <button
              onClick={() => {
                setCartItems((prevItems) => {

                  const existing = prevItems.find(
                    (item) => item.id === product.id
                  );

                  if (existing) {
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
                  `${quantity} ${product.name} added to cart`
                );

                setQuantity(1);
              }}
              className="bg-green-700 text-white px-8 py-3 rounded-lg"
            >
              Add to Cart
            </button>

            <button
              onClick={() => {

                if (isWishlisted) {

                  setWishlist(
                    wishlist.filter(
                      (item) => item.id !== product.id
                    )
                  );

                  toast.success("Removed from Wishlist");

                } else {

                  setWishlist([
                    ...wishlist,
                    product,
                  ]);

                  toast.success("Added to Wishlist");
                }

              }}
              className="bg-pink-600 text-white px-8 py-3 rounded-lg"
            >
              {isWishlisted ? "❤️ Wishlisted" : "🤍 Wishlist"}
            </button>

          </div>
                  </div>

      </div>

      {/* Write Review */}

      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-6">
          Write a Review
        </h2>

        <select
          value={reviewForm.rating}
          onChange={(e) =>
            setReviewForm({
              ...reviewForm,
              rating: Number(e.target.value),
            })
          }
          className="border p-3 rounded-lg w-full mb-4"
        >
          <option value={5}>★★★★★</option>
          <option value={4}>★★★★☆</option>
          <option value={3}>★★★☆☆</option>
          <option value={2}>★★☆☆☆</option>
          <option value={1}>★☆☆☆☆</option>
        </select>

        <textarea
          rows="4"
          placeholder="Write your review..."
          value={reviewForm.review}
          onChange={(e) =>
            setReviewForm({
              ...reviewForm,
              review: e.target.value,
            })
          }
          className="border p-4 rounded-lg w-full"
        />

        <button
          onClick={submitReview}
          className="mt-4 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
        >
          Submit Review
        </button>

      </div>

      {/* Customer Reviews */}

      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-6">
          Customer Reviews
        </h2>

        {reviews.length === 0 ? (

          <p className="text-gray-500">
            No reviews yet.
          </p>

        ) : (

          reviews.map((review) => (

            <div
              key={review.id}
              className="border rounded-lg p-5 mb-5 shadow-sm"
            >
              <h3 className="font-bold text-lg">
                {review.name}
              </h3>

              <p className="text-yellow-500 text-xl">
                {"⭐".repeat(review.rating)}
              </p>

              <p className="mt-2">
                {review.review}
              </p>

              <small className="text-gray-500">
                {new Date(
                  review.created_at
                ).toLocaleDateString()}
              </small>

            </div>

          ))

        )}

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