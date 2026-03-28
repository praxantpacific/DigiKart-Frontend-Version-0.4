import React from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

function ProductSearch({ searchResults, clearSearch, query }) {
  const [wishlist, setWishlist] = React.useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (!searchResults || searchResults.length === 0) return null;

  return (
    <div className="p-4">
      {/* Optional header showing the current search query */}
      {query && (
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white font-bold text-lg">
            Search results for: "{query}"
          </h2>
          <button
            onClick={clearSearch}
            className="px-4 py-1 bg-white/20 text-white rounded-full hover:bg-white/40 hover:text-black transition"
          >
            × Clear
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {searchResults.map((product) => (
          <div
            key={product._id}
            className="p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/30 to-cyan-400/30 group relative"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden transition transform group-hover:-translate-y-2 group-hover:shadow-[0_10px_40px_rgba(59,130,246,0.4)]">
              
              {/* Category Tag */}
              {product.category && (
                <span className="absolute top-3 left-3 text-[10px] px-2 py-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold shadow-md">
                  {product.category}
                </span>
              )}

              {/* Glow Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-xl"></div>

              <div className="relative z-10 flex flex-col items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-28 h-28 object-contain mb-4 drop-shadow-lg"
                />

                <h3
                  className={`text-xl font-bold text-center ${
                    query && product.name.toLowerCase().includes(query.toLowerCase())
                      ? "text-yellow-400"
                      : "text-white"
                  }`}
                >
                  {product.name}
                </h3>

                <p className="text-gray-400 text-sm text-center mt-1">
                  Digital subscription product
                </p>

                <p className="text-blue-400 text-lg font-semibold mt-3">
                  Rs. {Math.round(product.price).toLocaleString()}
                </p>

                <div className="flex gap-3 mt-5 justify-center">
                  <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:opacity-90 rounded-lg text-sm flex items-center gap-2 transition shadow-md">
                    <FaShoppingCart />
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product._id)}
                    className={`px-4 py-2 border rounded-lg transition transform active:scale-90
                      ${
                        wishlist.includes(product._id)
                          ? "border-red-400 text-red-500 scale-110"
                          : "border-white/20 text-white hover:border-red-400"
                      }`}
                  >
                    <FaHeart
                      className={`transition-all duration-300 ${
                        wishlist.includes(product._id) ? "fill-red-500" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductSearch;