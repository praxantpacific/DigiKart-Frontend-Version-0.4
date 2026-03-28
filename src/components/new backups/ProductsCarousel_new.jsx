import React, { useState, useEffect, useRef } from "react";
import { FaHeart, FaShoppingCart, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import netflix from "../assets/netflix.png";
import prime from "../assets/prime.png";
import youtube from "../assets/youtube.png";
import spotify from "../assets/spotify.png";
import hulu from "../assets/hulu.png";
import stan from "../assets/stan.png";
import cocgems from "../assets/cocgems.png";
import goldpass from "../assets/goldpass.png";

const ProductsCarousel = ({ searchQuery }) => {
  const products = [
    { name: "Netflix Premium", image: netflix, price: "Rs. 799", description: "4K Ultra HD streaming for 1 month" },
    { name: "Prime Video", image: prime, price: "Rs. 599", description: "Unlimited movies & Amazon Originals" },
    { name: "YouTube Premium", image: youtube, price: "Rs. 499", description: "Ad-free YouTube + background play" },
    { name: "Spotify Premium", image: spotify, price: "Rs. 399", description: "Ad-free music with offline download" },
    { name: "Hulu Subscription", image: hulu, price: "Rs. 699", description: "Stream latest TV shows & movies" },
    { name: "Stan Premium", image: stan, price: "Rs. 649", description: "Australian streaming service" },
    { name: "Clash of Clans Gems", image: cocgems, price: "Rs. 299", description: "Instant top-up for Clash of Clans" },
    { name: "Clash of Clans Gold Pass", image: goldpass, price: "Rs. 499", description: "Unlock exclusive rewards" },
  ];

  const [wishlist, setWishlist] = useState([]);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  const toggleWishlist = (i) => {
    setWishlist((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  // Filter products based on search query
  const filteredProducts = searchQuery
    ? products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  // Scroll first matched card into view when searchQuery changes
  useEffect(() => {
    if (!searchQuery) return;

    const matchedIndex = products.findIndex((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (matchedIndex !== -1 && cardRefs.current[matchedIndex]) {
      cardRefs.current[matchedIndex].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [searchQuery, products]);

  return (
    <section className="py-24 bg-gradient-to-b from-[#020617] via-[#0b1445] to-[#020617]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl font-bold mb-16">
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : "Popular Digital Products"}
          </span>
        </h2>

        <div className="relative">
          <div
            ref={containerRef}
            className="flex overflow-x-auto scroll-smooth space-x-4 pb-4 hide-scrollbar"
          >
            {filteredProducts.map((product, i) => {
              // Get original index for wishlist toggling
              const originalIndex = products.findIndex((p) => p.name === product.name);

              return (
                <div
                  key={originalIndex}
                  ref={(el) => (cardRefs.current[originalIndex] = el)}
                  className="min-w-[300px] p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/40 to-cyan-500/40 group flex-shrink-0"
                >
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden transition transform group-hover:-translate-y-2 group-hover:shadow-[0_10px_40px_rgba(59,130,246,0.4)]">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-xl"></div>
                    <div className="relative z-10">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-28 h-28 mx-auto mb-5 object-contain drop-shadow-lg"
                      />
                      <h3 className="text-xl font-bold text-center text-white">{product.name}</h3>
                      <p className="text-gray-400 text-sm text-center mt-2">{product.description}</p>
                      <p className="text-blue-400 text-center text-lg font-semibold mt-4">{product.price}</p>
                      <div className="flex gap-3 mt-6 justify-center">
                        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:opacity-90 rounded-lg text-sm flex items-center gap-2 transition shadow-md">
                          <FaShoppingCart /> Add to Cart
                        </button>
                        <button
                          onClick={() => toggleWishlist(originalIndex)}
                          className={`px-3 py-2 border rounded-lg transition transform active:scale-90 ${
                            wishlist.includes(originalIndex)
                              ? "border-red-400 text-red-500 scale-110"
                              : "border-white/20 text-white hover:border-red-400"
                          }`}
                        >
                          <FaHeart
                            className={`transition-all duration-300 ${
                              wishlist.includes(originalIndex) ? "fill-red-500" : ""
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsCarousel;