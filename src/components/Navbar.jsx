import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-pink-600 text-white px-6 py-4 flex justify-between items-center shadow-md relative">
      <div className="text-2xl font-bold">
        <Link to="/">MyShop</Link>
      </div>

      <div className="hidden md:flex space-x-6 text-lg font-medium">
        <Link to="/" className="hover:text-gray-200 transition">
          Home
        </Link>

        <Link to="/cart" className="hover:text-gray-200 transition">
          🛒 Cart
        </Link>
      </div>

      <button
        className="md:hidden text-3xl focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✖" : "☰"}
      </button>

      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-pink-600 flex flex-col items-center py-5 space-y-4 md:hidden z-10 text-lg">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            🛒 Cart
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
