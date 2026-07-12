import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
//import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { FaSearch } from "react-icons/fa";


const Shop = ({
  search,
  setSearch,
  setCartItems,
  wishlist,
  setWishlist,
}) => {
    const [searchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    useEffect(() => {
  fetch("http://localhost:5000/api/products")
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      setProducts(data);
    })
    .catch((error) => console.error(error));
}, []);

const urlCategory = searchParams.get("category");
const [selectedCategory, setSelectedCategory] = useState("All");
console.log("URL Category:", urlCategory);


const activeCategory = urlCategory || selectedCategory;
  const [sortOption, setSortOption] = useState("default");


  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

const matchesCategory =
  activeCategory === "All" ||
  product.category === activeCategory;


  return matchesSearch && matchesCategory;
});
const sortedProducts = [...filteredProducts];

// if (sortOption === "lowToHigh") {
//   sortedProducts.sort(
//     (a, b) => a.variants[0].price - b.variants[0].price
//   );
// }

// if (sortOption === "highToLow") {
//   sortedProducts.sort(
//     (a, b) => b.variants[0].price - a.variants[0].price
//   );
if (sortOption === "lowToHigh") {
  sortedProducts.sort(
    (a, b) => Number(a.price) - Number(b.price)
  );
}

if (sortOption === "highToLow") {
  sortedProducts.sort(
    (a, b) => Number(b.price) - Number(a.price)
  );

}else if (sortOption === "rating") {
  sortedProducts.sort((a, b) => b.rating - a.rating);
}

console.log("Active Category:", activeCategory);
console.log("Filtered Products:", filteredProducts);
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold text-green-700 text-center">
        Shop
      </h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border p-3 rounded-lg mt-8 mb-10"
      />


      <div className="flex gap-4 mb-8 flex-wrap">

 <button
  onClick={() => setSelectedCategory("All")}
  className={`px-4 py-2 rounded ${
    activeCategory  === "All"
      ? "bg-green-700 text-white"
      : "bg-gray-200"
  }`}
>
  All
</button>

  <button
    onClick={() => setSelectedCategory("Dry Fruits")}
   className={`px-4 py-2 rounded ${
activeCategory === "Dry Fruits"
    ? "bg-green-700 text-white"
    : "bg-gray-200"
}`}
  >
    Dry Fruits
  </button>

  <button
    onClick={() => setSelectedCategory("Saffron")}
    className={`px-4 py-2 rounded ${
  activeCategory === "Saffron"
    ? "bg-green-700 text-white"
    : "bg-gray-200"
}`}
  >
    Saffron
  </button>
  
  <button
    onClick={() => setSelectedCategory("Honey")}
    className={`px-4 py-2 rounded ${
  activeCategory === "Honey"
    ? "bg-green-700 text-white"
    : "bg-gray-200"
}`}
  >
    Honey
  </button>
  <button
  onClick={() => setSelectedCategory("Gift Packs")}
  className={`px-4 py-2 rounded ${
    activeCategory === "Gift Packs"
      ? "bg-green-700 text-white"
      : "bg-gray-200"
  }`}
>
  Gift Packs
</button>

</div>
<div className="flex justify-end mb-6">
  <select
    value={sortOption}
    onChange={(e) => setSortOption(e.target.value)}
    className="border p-2 rounded-lg"
  >
    <option value="default">Sort By</option>
    <option value="lowToHigh">Price: Low to High</option>
    <option value="highToLow">Price: High to Low</option>
    <option value="rating">Rating</option>
  </select>
</div>

   {sortedProducts.length > 0 ? (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {sortedProducts.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        setCartItems={setCartItems}
        wishlist={wishlist}
        setWishlist={setWishlist}
      />
    ))}
  </div>
) : (
  <div className="text-center py-20">
    <h2 className="text-3xl font-bold text-gray-700">
      <div className="flex justify-center mb-6">
  <FaSearch className="text-6xl text-gray-300" />
</div>

<h2 className="text-3xl font-bold text-gray-700">
  No products found
</h2>
    </h2>

    <p className="text-gray-500 mt-3">
      Try another keyword or browse all products.
    </p>

    <button
      onClick={() => {
        setSearch("");
        setSelectedCategory("All");
      }}
      className="mt-6 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition"
    >
      Show All Products
    </button>
  </div>
)}

    </div>
  );
};

export default Shop;