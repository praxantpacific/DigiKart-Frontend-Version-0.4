import React, { useEffect } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";

function SearchBar({ query, setQuery, setSearchResults }) {
  // Scroll to top when input is focused
  const handleFocus = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Perform search with debounce
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (query.trim() === "") {
        setSearchResults([]);
        return;
      }

      try {
        const res = await fetch(
          `http://localhost:5000/api/products/search?q=${query}`
        );
        const data = await res.json();
        setSearchResults(data);
      } catch (error) {
        console.error("Search error:", error);
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query, setSearchResults]);

  // Clear search input
  const clearSearch = () => {
    setQuery("");
    setSearchResults([]);
  };

  return (
    <div className="flex w-full max-w-xl mx-4 relative">
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={handleFocus}
        className="flex-1 px-4 py-2 rounded-full bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
      />

      {/* Search icon */}
      <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-white" />

      {/* Clear '×' button */}
      {query && (
        <button
          type="button"
          onClick={clearSearch}
          className="absolute right-8 top-1/2 -translate-y-1/2 text-white hover:text-black transition"
          title="Clear search"
        >
          <FaTimes />
        </button>
      )}
    </div>
  );
}

export default SearchBar;