import React from "react";
import { FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
import { TbTruckReturn } from "react-icons/tb";
import { PiDressThin } from "react-icons/pi";

function Footer() {
  return (
    <footer className="w-full bg-[#A93717] text-white">
      <div className="w-full h-20 bg-[#F8EDE7] flex justify-center gap-28">
        <h1 className="text-gray-400 flex justify-center items-center gap-2">
          <TbTruckReturn size={20} />
          Easy return
        </h1>
        <h1 className="text-gray-400 flex justify-center items-center gap-2">
          <PiDressThin size={20} />
          Book Your Product{" "}
        </h1>
      </div>

      <div className="px-4 md:px-16 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <h1 className="text-lg font-semibold">About Wonky</h1>
            <p className="text-sm leading-relaxed">
              Your one-stop destination for quality kids' clothing. We offer a
              wide range of dresses, casual wear, and party wear for your little
              ones.
            </p>
          </div>

          <div className="space-y-4">
            <h1 className="text-lg font-semibold">Quick Links</h1>
            <ul className="space-y-2 text-sm">
              <li className="cursor-pointer hover:underline">Home</li>
              <li className="cursor-pointer hover:underline">
                Boys Collection
              </li>
              <li className="cursor-pointer hover:underline">
                Girls Collection
              </li>
              <li className="cursor-pointer hover:underline">Track Order</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h1 className="text-lg font-semibold">Shipping & Policies</h1>
            <ul className="space-y-2 text-sm">
              <li className="cursor-pointer hover:underline">
                Shipping Policy
              </li>
              <li className="cursor-pointer hover:underline">Return Policy</li>
              <li className="cursor-pointer hover:underline">Privacy Policy</li>
              <li className="cursor-pointer hover:underline">
                Terms & Conditions
              </li>
              <li className="cursor-pointer hover:underline">Booking Policy</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h1 className="text-lg font-semibold">Follow Us</h1>
            <div className="flex gap-4 text-xl">
              <FaFacebook className="cursor-pointer hover:opacity-80" />
              <FaInstagram className="cursor-pointer hover:opacity-80" />
              <FaYoutube className="cursor-pointer hover:opacity-80" />
            </div>
            <p className="text-sm">
              Stay connected for exclusive offers and updates
            </p>
          </div>
        </div>
      </div>

      <div className=" mx-4 md:mx-16 border-t border-white/30 py-4 text-center text-sm">
        © 2025 Wonky. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
