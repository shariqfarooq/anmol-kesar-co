import { Link } from "react-router-dom";
import categories from "../data/categories";

const FeaturedCategories = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <h2 className="text-4xl font-bold text-center text-green-700">
        Shop by Category
      </h2>

      <p className="text-center text-gray-500 mt-3">
        Choose from our premium collection
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/shop?category=${category.name}`}
            className="block bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-60 object-contain rounded-t-2xl"
            />

            <div className="p-5 text-center">
              <h3 className="text-2xl font-bold">
                {category.name}
              </h3>
            </div>
          </Link>
        ))}

      </div>

    </section>
  );
};

export default FeaturedCategories;