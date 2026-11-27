
import { Link } from "react-router-dom";

const categories = [
  {
    id: 1,
    name: "Saffron",
    image: "/images/saffron.jpg",
  },
  {
    id: 2,
    name: "Dry Fruits",
    image: "/images/dryfruits.jpg",
  },
  {
    id: 3,
    name: "Gift Packs",
    image: "/images/giftpack.webp",
  },
  {
    id: 4,
    name: "Honey",
    image: "/images/honey.jpg",
  },
];

const Category = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.map((category) => (
        <Link
          key={category.id}
          to={`/shop?category=${encodeURIComponent(category.name)}`}
          className="block"
        >
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-40 object-cover rounded-lg"
            />

            <h3 className="text-lg font-semibold mt-3 text-center">
              {category.name}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Category;
