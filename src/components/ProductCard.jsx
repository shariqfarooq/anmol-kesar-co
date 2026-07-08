import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FaHeart, FaRegHeart } from "react-icons/fa";
const ProductCard = ({
  product,
  setCartItems,
  wishlist,
  setWishlist,
}) => {
  const isWishlisted = wishlist.some(
  (item) => item.id === product.id
);

const toggleWishlist = () => {
  if (isWishlisted) {
    setWishlist(
      wishlist.filter((item) => item.id !== product.id)
    );
  } else {
    setWishlist([...wishlist, product]);
  }
};
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

      {/* <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <p className="text-yellow-500 font-semibold">
          ⭐ {product.rating}
        </p>

        <h3 className="text-xl font-bold mt-2">
          {product.name}
        </h3>

        <p className="text-green-700 font-bold text-lg mt-2">
          ₹ {product.price}
        </p> */}
<div className="relative">
  <Link to={`/product/${product.id}`}>
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-56 object-cover"
    />
  </Link>

  <button
    onClick={toggleWishlist}
    className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md"
  >
    {isWishlisted ? (
      <FaHeart className="text-red-500 text-xl" />
    ) : (
      <FaRegHeart className="text-gray-500 text-xl" />
    )}
  </button>
</div>

<div className="p-5">

  <p className="text-yellow-500 font-semibold">
    ⭐ {product.rating}
  </p>

  <Link to={`/product/${product.id}`}>
    <h3 className="text-xl font-bold mt-2 hover:text-green-700">
      {product.name}
    </h3>
  </Link>

  <p className="text-green-700 font-bold text-lg mt-2">
    ₹ {product.price}
  </p>
  
        <button   onClick={() => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { ...product, quantity: 1 }];
    });
      toast.success(`${product.name} added to cart!`);
  }}
  className="w-full bg-green-700 text-white py-3 rounded-xl mt-5 hover:bg-green-800 transition"
>
          Add to Cart
        </button>

      </div>

    </div>
  );
};

export default ProductCard;