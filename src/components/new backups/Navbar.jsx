import React, { useState } from "react";
import DigiKart from "../components/DigiKart";
import SearchBar from "../components/SearchBar";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar({ setSearchResults }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-4 bg-gray-900/80 backdrop-blur-lg shadow-md">
        
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 mb-2 md:mb-0">
          <DigiKart />
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 justify-center">
          <SearchBar setSearchResults={setSearchResults} />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-4 items-center">
          <Link to="/products" className="text-white opacity-70 hover:opacity-100">
            Products
          </Link>

          <Link to="/about" className="text-white opacity-70 hover:opacity-100">
            About
          </Link>

          <Link to="/faq" className="text-white opacity-70 hover:opacity-100">
            FAQ
          </Link>

          <Link
            to="/login"
            className="bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 rounded-lg text-white font-semibold"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-2 rounded-lg text-white font-semibold"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-900 bg-opacity-95 flex flex-col items-center gap-6 pt-32 z-40 md:hidden">
          
          {/* Mobile Search */}
          <SearchBar setSearchResults={setSearchResults} />

          <Link to="/products" className="text-white text-xl">
            Products
          </Link>

          <Link to="/about" className="text-white text-xl">
            About
          </Link>

          <Link to="/faq" className="text-white text-xl">
            FAQ
          </Link>

          <Link
            to="/login"
            className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 rounded-lg text-white"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 rounded-lg text-white"
          >
            Register
          </Link>
        </div>
      )}

      {/* Space for fixed navbar */}
      <div className="pt-28 md:pt-20"></div>
    </>
  );
}

export default Navbar;