// import products from "../data/products";
// import ProductCard from "./ProductCard";

// const FeaturedProducts = ({
//   setCartItems,
//   wishlist,
//   setWishlist,
// }) => {
//   const featuredProducts = products.slice(0, 4);

//   return (
//     <section className="max-w-7xl mx-auto px-6 py-20">
//       <div className="text-center mb-12">
//         <p className="text-green-700 font-semibold uppercase tracking-widest">
//           Featured Collection
//         </p>

//         <h2 className="text-4xl font-bold mt-2">
//           Our Best Products
//         </h2>

//         <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
//           Carefully selected premium Kashmiri products with
//           exceptional quality and authentic taste.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//         {featuredProducts.map((product) => (
//           <ProductCard
//             key={product.id}
//             product={product}
//             setCartItems={setCartItems}
//             wishlist={wishlist}
//             setWishlist={setWishlist}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default FeaturedProducts;
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const FeaturedProducts = ({
  setCartItems,
  wishlist,
  setWishlist,
}) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error(error));
  }, []);

  const featuredProducts = products.slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-green-700 font-semibold uppercase tracking-widest">
          Featured Collection
        </p>

        <h2 className="text-4xl font-bold mt-2">
          Our Best Products
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Carefully selected premium Kashmiri products with
          exceptional quality and authentic taste.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {featuredProducts.map((product) => (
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