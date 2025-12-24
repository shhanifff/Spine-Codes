
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaStar, FaTape } from "react-icons/fa";
import { getProducts } from "../api/productApi";

function BookindPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentProduct, setCurrentProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProducts(); 
        const product = res.data.find((p) => p._id === id);

        if (!product) return;

        setCurrentProduct(product);
        setSelectedSize(product.sizes[0]);
        setSelectedColor(product.color); 
      } catch (error) {
        console.error("BookingPage Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p className="text-center py-10">Loading...</p>;
  }

  if (!currentProduct) {
    return <div className="text-center py-10">Product not found</div>;
  }

  const discountPrice = currentProduct.price - 600;

  return (
    <div className="w-full px-4 md:px-44 py-6 flex gap-5">
      <div className="w-1/2 border border-gray-200 rounded-xl p-3">
        <img
          src={currentProduct.images[0]}
          alt={currentProduct.title}
          className="h-1/2 w-full object-cover rounded-xl"
        />

        <div className="py-5">
          <div className="flex items-center gap-2 py-3">
            <h1 className="text-3xl font-semibold">{currentProduct.title}</h1>
            <FaStar className="text-yellow-400" />
            <span>4.5</span>
            <span className="text-gray-400">(0 reviews)</span>
          </div>

          <div className="flex items-center gap-4 text-2xl">
            <span className="line-through text-gray-400">
              ₹{currentProduct.price}
            </span>
            <span className="text-green-600 font-semibold">
              ₹{discountPrice}
            </span>
            <span className="bg-[#D4183D] text-white text-sm px-2 py-1 rounded-lg">
              30% OFF
            </span>
          </div>

          <div className="space-y-3 mt-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl">Size: {selectedSize}</h2>
              <span className="flex items-center gap-1 text-[#E55329] underline cursor-pointer">
                Size Chart <FaTape />
              </span>
            </div>

            <div className="flex gap-3 flex-wrap">
              {currentProduct.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 rounded-xl border
                    ${
                      selectedSize === size
                        ? "border-[#E55329] ring-1 ring-[#E55329]"
                        : "border-gray-300"
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <div>
              <h2 className="text-xl">Color: {selectedColor.name}</h2>
              <div
                className="w-8 h-8 rounded-full border"
                style={{ backgroundColor: selectedColor.value }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border border-gray-200 p-8 rounded-xl w-1/3">
        <h1 className="text-xl border-b pb-3">Summary</h1>

        <div className="py-4 space-y-2">
          <div className="flex justify-between">
            <span>Price</span>
            <span>₹ {discountPrice}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery</span>
            <span>₹ 50</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>₹ {discountPrice + 50}</span>
          </div>
        </div>

        <button
          onClick={() => navigate("/thankyou")}
          className="w-full py-2 bg-[#E55329] rounded-lg text-white"
        >
          Confirm & Pay ₹{discountPrice + 50}
        </button>
      </div>
    </div>
  );
}

export default BookindPage;
