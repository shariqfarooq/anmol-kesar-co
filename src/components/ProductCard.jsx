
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

const user = JSON.parse(localStorage.getItem("user"));

const toggleWishlist = async () => {
  if (!user) {
    alert("Please login first");
    return;
  }

  if (isWishlisted) {
    await fetch(
      `http://localhost:5000/api/wishlist/${user.id}/${product.id}`,
      {
        method: "DELETE",
      }
    );

    setWishlist(
      wishlist.filter((item) => item.id !== product.id)
    );

    toast.success("Removed from wishlist");
  } else {
    await fetch("http://localhost:5000/api/wishlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: user.id,
        product_id: product.id,
      }),
    });

    setWishlist([...wishlist, product]);

    toast.success("Added to wishlist");
  }
};
  return (
    
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

      
<div className="relative overflow-hidden">
  <Link to={`/product/${product.id}`}>
<img
  src={`http://localhost:5000/images/${product.image}`}
  alt={product.name}
  className="w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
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
  
<button
  onClick={() => {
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

      return [
        ...prevItems,
        {
          ...product,
          quantity: 1,
        },
      ];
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