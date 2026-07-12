import { Link } from "react-router-dom";
import imageMap from "../data/imageMap";

const Wishlist = ({ wishlist, setWishlist, setCartItems }) => {
  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };
const addToCart = (item) => {
  setCartItems((prev) => {
const existing = prev.find(
  (p) => p.id === item.id
);
    if (existing) {
 return prev.map((p) =>
  p.id === item.id
    ? { ...p, quantity: p.quantity + 1 }
    : p
);
    }

    return [
  ...prev,
{
  ...item,
  quantity: 1,
}
];
  });

  setWishlist((prev) =>
    prev.filter((p) => p.id !== item.id)
  );
};
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        My Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <h2 className="text-2xl text-gray-500">
          Your wishlist is empty ❤️
        </h2>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md p-5"
            >
              <Link to={`/product/${item.id}`}>
                <img
                  src={imageMap[item.image]}
                  alt={item.name}
                  className="w-full h-52 object-cover rounded-lg"
                />

                <h2 className="text-xl font-bold mt-4 hover:text-green-700">
                  {item.name}
                </h2>
              </Link>

              <p className="text-green-700 font-bold mt-2">
  ₹{item.price}
</p>

              <div className="flex gap-3 mt-5">
                {/* <button
                  onClick={() =>
                    setCartItems((prev) => [...prev, { ...item, quantity: 1 }])
                  }
                  className="flex-1 bg-green-700 text-white py-2 rounded-lg hover:bg-green-800"
                >
                  Add to Cart
                </button> */}
                <button
  onClick={() => addToCart(item)}
  className="flex-1 bg-green-700 text-white py-2 rounded-lg hover:bg-green-800"
>
  Add to Cart
</button>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="bg-red-500 text-white px-4 rounded-lg hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;