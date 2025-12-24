import React from "react";
import { FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
import { HiMagnifyingGlass } from "react-icons/hi2";

function Navbar() {
  return (
    <div className="bg-[#F8EDE7] w-full px-4 md:px-16 py-6 text-[#370B74]">
      <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-sm md:text-base">
        <h1 className="text-center md:text-left">
          Welcome to Wonky online eCommerce store.
        </h1>

        <div className="flex items-center gap-3">
          <span>Follow us on:</span>
          <FaFacebook className="cursor-pointer" />
          <FaYoutube className="cursor-pointer" />
          <FaInstagram className="cursor-pointer" />
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4 mt-5">
        <img
          src="https://res.cloudinary.com/dvj3mphwu/image/upload/v1766468692/image_16_al9otx.png"
          alt="Wonky Logo"
        />

        <div className="relative w-full md:w-[30%]">
          <HiMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search products"
            className="w-full h-12 bg-white text-gray-400 rounded-xl pl-12 pr-4 outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
