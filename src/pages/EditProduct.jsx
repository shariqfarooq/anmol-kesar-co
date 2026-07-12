import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    image: "",
    rating: "",
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        const selectedProduct = data.find(
          (item) => item.id === Number(id)
        );

        if (selectedProduct) {
          setProduct(selectedProduct);
        }
      })
      .catch((err) => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      `http://localhost:5000/api/products/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      }
    );

    const data = await response.json();

    alert(data.message);

    navigate("/admin");
  } catch (error) {
    console.error(error);
    alert("Error updating product");
  }
};

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg mt-10">
      <h2 className="text-3xl font-bold mb-6 text-green-700">
        Edit Product
      </h2>

<form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="category"
          value={product.category}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          rows="4"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="image"
          value={product.image}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          value={product.rating}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />
<button
  type="submit"
  className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition"
>
  Update Product
</button>
      </form>
      
    </div>
  );
};

export default EditProduct;