import products from "../data/products";
import ProductCard from "./ProductCard";

const FeaturedProducts = ({
  setCartItems,
  wishlist,
  setWishlist,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <h2 className="text-4xl font-bold text-center text-green-700">
        Featured Products
      </h2>

      <p className="text-center text-gray-500 mt-3">
        Handpicked premium products from Kashmir
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

        {products.map((product) => (
       <ProductCard
  key={product.id}
  product={product}
  setCartItems={setCartItems}
  wishlist={wishlist}
  setWishlist={setWishlist}
/>
        ))}

      </div>

    </section>
  );
};

export default FeaturedProducts;