import imageMap from "../data/imageMap";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ProductTable = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/products/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    alert(data.message);

    // Remove the deleted product from the table
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== id)
    );
  } catch (error) {
    console.error(error);
    alert("Error deleting product");
  }
};
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-2xl font-bold mb-6">
        Products
      </h2>

      <table className="w-full border-collapse">
        <thead>
         <tr className="bg-green-700 text-white">
  <th className="p-3">Image</th>
  <th className="p-3">Name</th>
  <th className="p-3">Category</th>
  <th className="p-3">Price</th>
  <th className="p-3">Rating</th>
  <th className="p-3">Actions</th>
</tr>
        </thead>

<tbody>
  {products.map((product) => (
    <tr key={product.id} className="border-b">
      <td className="p-3">
        <img
          src={imageMap[product.image]}
          alt={product.name}
          className="w-16 h-16 object-cover rounded"
        />
      </td>

      <td className="p-3">{product.name}</td>

      <td className="p-3">{product.category}</td>

      <td className="p-3">₹ {product.price}</td>

      <td className="p-3">⭐ {product.rating}</td>

      <td className="p-3">
        <div className="flex gap-2">
          <Link
            to={`/admin/edit-product/${product.id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Edit
          </Link>

          <button
            onClick={() => handleDelete(product.id)}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  ))}
</tbody>
      </table>
    </div>
  );
};

export default ProductTable;