import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">MyShop</h2>
          <p className="text-sm leading-relaxed">
            Discover the latest trends and unbeatable prices at MyShop. Shop
            smarter, live better.
          </p>
        </div>

        {/* Middle Section */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>

            <li>
              <Link to="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">
            Stay Connected
          </h3>
          <p className="text-sm mb-3">Follow us on social media</p>
          <div className="flex space-x-4 text-2xl">
            <span className="hover:text-blue-400 cursor-pointer">📘</span>
            <span className="hover:text-pink-400 cursor-pointer">📸</span>
            <span className="hover:text-sky-400 cursor-pointer">🐦</span>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} MyShop — All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
