import React, { useState, useEffect } from "react";
import api from "../api/axios"; 
import { FaHeart, FaShoppingCart, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const ProductsCarousel = () => {
  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("api/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const nextSlide = () => {
    if (index < products.length - 3) setIndex(index + 1);
  };

  const prevSlide = () => {
    if (index > 0) setIndex(index - 1);
  };

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist((prev) => prev.filter((item) => item !== id));
    } else {
      setWishlist((prev) => [...prev, id]);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden px-4 sm:px-6 lg:px-10 py-24 text-white">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* Floating Blur Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Gradient Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
             Our Popular Products
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Explore our most loved digital products, subscriptions, and gift cards specialized for our DigiKart customers.
          </p>
        </div>

        <div className="relative">

          {/* Carousel Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-full z-20 hover:bg-blue-600 transition shadow-lg"
          >
            <FaChevronLeft />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-full z-20 hover:bg-blue-600 transition shadow-lg"
          >
            <FaChevronRight />
          </button>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 320}px)` }}
            >

              {/* Skeleton Loader */}
              {loading &&
                Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="min-w-[300px] mx-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 animate-pulse"
                  >
                    <div className="w-28 h-28 bg-white/10 mx-auto rounded-lg mb-4"></div>
                    <div className="h-4 bg-white/10 rounded w-2/3 mx-auto mb-2"></div>
                    <div className="h-3 bg-white/10 rounded w-1/2 mx-auto"></div>
                  </div>
                ))}

              {/* Products */}
              {!loading && products.map((product) => (
                <div
                  key={product._id}
                  className="min-w-[300px] mx-4 p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/40 to-cyan-500/40 group"
                >
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden transition transform group-hover:-translate-y-2 group-hover:shadow-[0_10px_40px_rgba(59,130,246,0.4)]">

                    {/* Category Tag */}
                    <span className="absolute top-3 left-3 text-[10px] px-2 py-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold shadow-md">
                      {product.category}
                    </span>

                    {/* Glow Hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-xl rounded-2xl"></div>

                    <div className="relative z-10">

                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-28 h-28 mx-auto mb-5 object-contain drop-shadow-lg"
                      />

                      <h3 className="text-xl font-bold text-center text-white">
                        {product.name}
                      </h3>

                      <p className="text-gray-300 text-sm text-center mt-2">
                        Digital subscription product
                      </p>

                      <p className="text-blue-400 text-center text-lg font-semibold mt-4">
                        Rs. {Math.round(product.price).toLocaleString()}
                      </p>

                      <div className="flex gap-3 mt-6 justify-center">
                        <button className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 rounded-lg text-sm flex items-center gap-2 transition shadow-md">
                          <FaShoppingCart />
                          Add to Cart
                        </button>

                        <button
                          onClick={() => toggleWishlist(product._id)}
                          className={`px-3 py-2 border rounded-lg transition transform active:scale-90
                            ${wishlist.includes(product._id)
                              ? "border-red-400 text-red-500 scale-110"
                              : "border-white/20 text-white hover:border-red-400"
                            }`}
                        >
                          <FaHeart className={`${wishlist.includes(product._id) ? "fill-red-500" : ""}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradientMove 12s ease infinite;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-blob1 {
          animation: blobFloat1 18s ease-in-out infinite;
        }
        .animate-blob2 {
          animation: blobFloat2 22s ease-in-out infinite;
        }
        .animate-blob3 {
          animation: blobFloat3 26s ease-in-out infinite;
        }

        @keyframes blobFloat1 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(40px, 60px) scale(1.1); }
        }
        @keyframes blobFloat2 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-50px, -40px) scale(1.15); }
        }
        @keyframes blobFloat3 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(30px, -50px) scale(1.1); }
        }
      `}</style>
    </section>
  );
};

export default ProductsCarousel;