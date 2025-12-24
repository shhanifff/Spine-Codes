import React from "react";
import { useNavigate } from "react-router-dom";

function Thankyou() {

    const navigate=useNavigate()

  return (
    <div>
      <div className="w-full h-40 bg-green-500 flex justify-center items-center">
        <h1 className="text-3xl">Order Successful </h1>
      </div>
      <div className="w-full h-[60vh] flex justify-center items-center flex-col space-y-3">
        <img
          src="https://res.cloudinary.com/dvj3mphwu/image/upload/v1766481757/Eo_circle_green_checkmark.svg_ydcj6j.png"
          className="w-40 h-40"
          alt="Tick mark"
        />
        <h1 className="text-2xl">Thank you for shopping</h1>
        <p className="text-xl text-gray-400 text-center">
          Your order has been successfully placed and is
          <br /> now being processed.
        </p>
        <button className="bg-[#E55329] py-3 px-4 cursor-pointer rounded-lg text-white" onClick={()=> navigate("/")} >
          Go to Home
        </button>
      </div>
    </div>
  );
}

export default Thankyou;
