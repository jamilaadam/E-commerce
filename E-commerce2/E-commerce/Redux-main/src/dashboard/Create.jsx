import { useState } from "react";
import Sidebar from "./Sidebar";
import axios from "axios";

function Create() {
  const [product, setproduct] = useState({
    name: "",
    description: "",
    user: "",
  });
  const [file, setFile] = useState(null); // for image file

  // Handle text input changes
  const handleChange = (e) => {
    setproduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // Handle file input change
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Submit form to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select an image");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", product.name);
      formData.append("description", product.description);
      formData.append("pruce", product.price);
      formData.append("image", file); // key must match multer field name

      await axios.post("http://localhost:5000/product", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("product created successfully!");
      setproduct({ name: "", description: "", price: "" });
      setFile(null);
    } catch (err) {
      console.log(err);
      alert("Error creating product");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-2xl font-bold mb-6">Create New product</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow-md max-w-md mx-auto flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Enter product name"
            value={product.name}
            onChange={handleChange}
            className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="text"
            name="description"
            placeholder="Enter product description"
            value={product.description}
            onChange={handleChange}
            className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="text"
            name="user"
            placeholder="Enter author name"
            value={product.price}
            onChange={handleChange}
            className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-2xl hover:bg-blue-600 transition"
          >
            Create product
          </button>
        </form>
      </div>
    </div>
  );
}

export default Create;
