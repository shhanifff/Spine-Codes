import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate=useNavigate()
  const discountPrice = product.price - 600;

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-lg transition">
      <div className="w-full h-56 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover rounded-t-2xl"
        />
      </div>

      <div className="mt-4 space-y-0.5 px-2 py-2">
        <button className="bg-blue-700 w-full py-1 rounded-lg text-white hidden group-hover:block transition duration-500 cursor-pointer"  onClick={()=> navigate(`/product/${product._id}`)} >
          Buy Now
        </button>

        <h1 className="font-medium text-sm line-clamp-2">{product.title}</h1>

        <div className="text-sm">
          <span className="line-through text-gray-400 mr-2">
            ₹{product.price}
          </span>
          <span className="text-green-600 font-semibold">₹{discountPrice}</span>
          <span className="bg-[#D4183D] ml-1 text-sm text-white px-1 py-0.5  rounded-lg">
            30% OFF
          </span>
        </div>

        <div className="flex items-center gap-1 text-sm">
          <FaStar className="text-yellow-400" />
          <span>4.5</span>
          <span className="text-gray-400">(0 reviews)</span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
