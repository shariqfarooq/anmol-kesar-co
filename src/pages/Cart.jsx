import { Link } from "react-router-dom";
const Cart = ({ cartItems, setCartItems}) =>{


 const totalPrice = cartItems.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);  

  const removeFromCart = (id) => {
  const updatedCart = cartItems.filter((item) => item.id !== id);
  setCartItems(updatedCart);
};
const increaseQuantity = (id) => {
  const updatedCart = cartItems.map((item) =>
    item.id === id
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );

  setCartItems(updatedCart);
};

const decreaseQuantity = (id) => {
  const updatedCart = cartItems
    .map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
    .filter((item) => item.quantity > 0);

  setCartItems(updatedCart);
};
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        My Cart
      </h1>

      {cartItems.length === 0 ? (
        <h2 className="text-2xl text-gray-500">
          Your cart is empty
        </h2>
      ) : (
        <div className="space-y-6">
          {cartItems.map((item) => (

            
            <div
              key={item.id}
              className="flex items-center justify-between bg-white shadow-md rounded-xl p-5"
            >
              <div className="flex items-center gap-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div>


                  <h2 className="text-xl font-bold">
    {item.name}
  </h2>

  <p className="text-green-700 font-semibold">
    ₹{item.price}
  </p>

  <div className="flex items-center gap-3 mt-3">

  <button
    onClick={() => decreaseQuantity(item.id)}
    className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
  >
    −
  </button>

  <span className="font-bold text-lg">
    {item.quantity}
  </span>

  <button
    onClick={() => increaseQuantity(item.id)}
    className="bg-green-700 text-white px-3 py-1 rounded hover:bg-green-800"
  >
    +
  </button>

</div>

  <p className="font-bold">
    Subtotal: ₹{item.price * item.quantity}
  </p>


                </div>
                {/* <button
  onClick={() => removeFromCart(item.id)}
  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 "
>
  Remove
</button> */}

              </div>
              
            </div>
            
          ))
          }
          
   
          <div className="flex justify-between items-center border-t pt-6 mt-8">
            <h2 className="text-2xl font-bold">
              Total
            </h2>

            <h2 className="text-2xl font-bold text-green-700">
              ₹ {totalPrice}
            </h2>
            
          </div>
<div className="mt-8 text-right">
  <Link
    to="/checkout"
    className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition"
  >
    Proceed to Checkout
  </Link>
</div>

        </div>
      )}
    </div>
  );
};

export default Cart;