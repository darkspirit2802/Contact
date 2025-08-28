import Image from "next/image";
import React from "react";

const Navbar = () => {
  return (
    <nav className="py-4 flex items-center justify-between z-50 bg-white">
      <a href="#top" className="flex items-center">
        <Image src="/assets/logo.png" width={84} height={36} alt="logo" />
      </a>

      <ul className="flex items-center gap-8">
        <li className="text-gray-800 font-medium cursor-pointer">Home</li>
        <li className="text-gray-800 font-medium cursor-pointer flex items-center gap-1">
          Services
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
            <path
              d="M7 10l5 5 5-5"
              stroke="#222"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </li>
        <li className="text-gray-800 font-medium cursor-pointer">
          <a href="#testimonials">Blogs</a>
        </li>
      </ul>

      <a
        href="#contact"
        className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-400 text-white px-5 py-2 rounded-full font-medium shadow hover:from-blue-600 transition"
      >
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
          <path
            d="M22 16.92V19a2 2 0 01-2.18 2A19.86 19.86 0 013 5.18 2 2 0 015 3h2.09a2 2 0 012 1.72c.13 1.06.37 2.09.72 3.06a2 2 0 01-.45 2.11l-.27.27a16 16 0 006.6 6.6l.27-.27a2 2 0 012.11-.45c.97.35 2 .59 3.06.72a2 2 0 011.72 2z"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Contact us
      </a>
    </nav>
  );
};

export default Navbar;
