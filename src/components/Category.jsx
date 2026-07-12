import { Link } from "react-router-dom";

...

{categories.map((category) => (
  <Link
    key={category.id}
    to={`/shop?category=${category.name}`}
    className="block"
  >
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
      <img src={category.image} alt={category.name} />
      <h3>{category.name}</h3>
    </div>
  </Link>
))}