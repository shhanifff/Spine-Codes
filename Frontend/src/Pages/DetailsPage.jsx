import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaStar, FaTape } from "react-icons/fa";
import RelatedItems from "../Components/RelatedItems";
import { getProducts } from "../api/productApi";

function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentProduct, setCurrentProduct] = useState(null);
  const [activeImg, setActiveImg] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();
        const found = res.data.find((p) => p._id === id);

        if (found) {
          setCurrentProduct(found);
          setActiveImg(found.images[0]);
          setSelectedSize(found.sizes?.[0] || "");
        }
      } catch (error) {
        console.error("Details Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [id]);

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!currentProduct) return <div>Product not found</div>;

  const discountPrice = currentProduct.price - 600;

  return (
    <div className="w-full px-4 md:px-16 py-10">
      <div className="flex flex-col lg:flex-row gap-10 items-start">
        <div className="flex lg:flex-col gap-3">
          {currentProduct.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={currentProduct.title}
              onClick={() => setActiveImg(img)}
              className={`w-20 h-24 object-cover cursor-pointer border
                ${activeImg === img ? "border-black" : "border-gray-300"}`}
            />
          ))}
        </div>

        <div className="flex-1">
          <img
            src={activeImg}
            alt={currentProduct.title}
            className="w-full h-[520px] object-cover"
          />
        </div>

        <div className="flex-1 space-y-10">
          <div>
            <h1 className="text-3xl font-semibold">{currentProduct.title}</h1>

            <div className="flex items-center gap-2">
              <FaStar className="text-yellow-400" />
              <span>4.5</span>
              <span className="text-gray-400">(0 reviews)</span>
            </div>

            <div className="flex items-center gap-4 text-2xl mt-2">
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
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl">Size: {selectedSize}</h2>
              <span className="flex items-center gap-1 text-[#E55329] cursor-pointer underline">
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
          </div>

          <div>
            <h2 className="text-xl mb-2">
              Color: {currentProduct.color.name}
            </h2>
            <div
              className="w-8 h-8 rounded-full border"
              style={{ backgroundColor: currentProduct.color.value }}
            />
          </div>

          <button
            className="bg-[#E55329] text-white px-6 py-3 rounded-lg w-full cursor-pointer"
            onClick={() => navigate(`/booking/${id}`)}
          >
            Buy Now
          </button>
        </div>
      </div>

      <RelatedItems />
    </div>
  );
}

export default DetailsPage;
