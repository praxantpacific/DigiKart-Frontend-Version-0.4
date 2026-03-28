import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ setSearchResults }) {
  const [query, setQuery] = useState("");

  // Scroll to top when input is focused
  const handleFocus = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // smooth scroll to top
    });
  };

  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (query.trim() === "") {
        setSearchResults([]);
        return;
      }

      const res = await fetch(
        `http://localhost:5000/api/products/search?q=${query}`
      );

      const data = await res.json();
      setSearchResults(data);
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query, setSearchResults]);

  return (
    <div className="flex w-full max-w-xl mx-4">
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={handleFocus} // scroll to top when clicked/focused
        className="flex-1 px-4 py-2 rounded-l-full bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button className="px-4 py-2 rounded-r-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white">
        <FaSearch />
      </button>
    </div>
  );
}

export default SearchBar;