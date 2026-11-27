import { useState } from "react";

const AddProduct = () => {
  const [product, setProduct] = useState({
  name: "",
  category: "",
  description: "",
  price: "",
  rating: "",
});

const [image, setImage] = useState(null);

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
  formData.append("image", image);

  try {
    const response = await fetch(
      "http://localhost:5000/api/products",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    alert(data.message);

    setProduct({
      name: "",
      category: "",
      description: "",
      price: "",
      rating: "",
    });

    setImage(null);
  } catch (error) {
    console.error(error);
    alert("Error adding product");
  }
};

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg mt-10">
      <h2 className="text-3xl font-bold mb-6 text-green-700">
        Add New Product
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
<input
  type="file"
  accept="image/*"
  onChange={(e) => setImage(e.target.files[0])}
  className="w-full border p-3 rounded-lg"
  required
/>

        <textarea
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          rows="4"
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
          type="text"
          name="image"
          placeholder="Image Name (example: almond.jpg)"
          value={product.image}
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

        <button
          type="submit"
          className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition"
        >
          Add Product
        </button>

      </form>
    </div>
  );
};

export default AddProduct;