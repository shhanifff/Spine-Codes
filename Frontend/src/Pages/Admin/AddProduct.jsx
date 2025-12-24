import React, { useState } from "react";
import { IoColorPaletteOutline } from "react-icons/io5";
import { addProduct } from "../../api/productApi";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [color, setColor] = useState("#000000");
  const [colorName, setColorName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [images, setImages] = useState([]);

  const addImage = () => {
    if (!imageUrl.trim()) return;
    setImages([...images, imageUrl]);
    setImageUrl("");
  };

  const removeImage = (indexToRemove) => {
    setImages(images.filter((_, index) => index !== indexToRemove));
  };

  const resetForm = () => {
    setTitle("");
    setPrice("");
    setDesc("");
    setColor("#000000");
    setColorName("");
    setImageUrl("");
    setImages([]);
  };

  const navigate = useNavigate();

  const handleSave = async () => {
    const productData = {
      title,
      price: Number(price),
      desc,
      color: {
        name: colorName,
        value: color,
      },
      images,
    };

    if (!title || !price || !desc || !colorName || images.length === 0) {
      alert("Please fill all fields and add at least one image");
      return;
    }

    try {
      const response = await addProduct(productData);

      alert("Product added successfully");

      resetForm();

      navigate(-1);
    } catch (error) {
      console.error("Add Product Error:", error);

      const message = error?.response?.data?.message || "Something went wrong";

      alert(`${message}`);
    }
  };

  return (
    <div className="w-full px-6 md:px-16 py-8">
      <h1 className="text-2xl font-semibold mb-6">Add Product</h1>

      <div className="flex flex-col lg:flex-row gap-10 text-gray-600">
        <div className="w-full lg:w-1/2 space-y-4">
          <div>
            <label className="block mb-1 font-medium">Product Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 border-gray-400"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Price</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 border-gray-400"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Description</label>
            <textarea
              rows={5}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 border-gray-400"
            />
          </div>
        </div>

        <div className="w-full lg:w-1/2 space-y-6">
          <div className="flex gap-5">
            <div className="w-1/2 flex flex-col">
              <label>Colour</label>
              <div className="border rounded-lg px-1 flex items-center gap-1 border-gray-400">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full h-10 cursor-pointer"
                />
                <IoColorPaletteOutline size={22} />
              </div>
            </div>

            <div className="w-1/2 flex flex-col">
              <label>Colour Name</label>
              <input
                type="text"
                value={colorName}
                onChange={(e) => setColorName(e.target.value)}
                className="border w-full h-10 rounded-lg px-2 border-gray-400"
                placeholder="Colour Name"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1 font-medium">Image URL</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="flex-1 border rounded-lg px-3 py-2 border-gray-400"
              />
              <button
                onClick={addImage}
                className="bg-[#E55329] text-white px-4 rounded-lg"
              >
                Add
              </button>
            </div>
          </div>

          {images.length > 0 && (
            <div>
              <label className="block mb-2 font-medium">Image Preview</label>
              <div className="flex gap-3 flex-wrap">
                {images.map((img, index) => (
                  <div key={index} className="relative">
                    <img
                      src={img}
                      alt="preview"
                      className="w-20 h-20 object-cover rounded border"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-600 text-white w-5 h-5 rounded-full text-xs"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center gap-6 mt-10">
        <button
          onClick={resetForm}
          className="border border-gray-400 px-8 py-2 rounded-lg text-gray-600 cursor-pointer"
        >
          Cancel
        </button>

        <button
          onClick={handleSave}
          className="bg-[#E55329] text-white px-8 py-2 rounded-lg"
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default AddProduct;
