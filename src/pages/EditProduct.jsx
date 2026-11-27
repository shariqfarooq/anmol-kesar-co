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
    rating: "",
    image: "",
  });

  const [image, setImage] = useState(null);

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

    const formData = new FormData();

    formData.append("name", product.name);
    formData.append("category", product.category);
    formData.append("description", product.description);
    formData.append("price", product.price);
    formData.append("rating", product.rating);

    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "PUT",
          body: formData,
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
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          rows="4"
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          placeholder="Rating"
          value={product.rating}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <div>
          <p className="font-semibold mb-2">
            Current Image
          </p>

          <img
            src={`http://localhost:5000/images/${product.image}`}
            alt={product.name}
            className="w-40 h-40 object-cover rounded-lg border"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Upload New Image (Optional)
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full border p-3 rounded-lg"
          />

          <p className="text-sm text-gray-500 mt-2">
            Leave empty if you don't want to change the image.
          </p>
        </div>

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