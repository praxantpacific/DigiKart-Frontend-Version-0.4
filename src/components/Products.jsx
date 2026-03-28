"use client";

import React, { useState, useEffect, useRef } from "react";
import api from "../api/axios";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { flyToCart } from "../utils/flyToCart";
import { premiumToast } from "../utils/premiumToast";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [disabledButtons, setDisabledButtons] = useState({});

  const { addToCart, toggleWishlist, isWishlisted, openCart } = useCart();
  const { isAuthenticated } = useAuth();

  const navigate = useNavigate();
  const imgRefs = useRef({});
  const animationQueue = useRef(Promise.resolve());

  // ================= FETCH PRODUCTS =================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ================= NAVIGATION =================
  const handleNavigate = (product) => {
    const slug = product.name.toLowerCase().replace(/\s+/g, "-");

    if (slug.includes("netflix")) {
      navigate("/products/netflix");
    } else {
      navigate(`/products/${slug}`);
    }
  };

  // ================= ADD TO CART =================
  const handleAddToCart = (product, e) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      premiumToast.warning("Login to add items to cart");
      return;
    }

    const imgRef = imgRefs.current[product._id];
    if (!imgRef) return;

    setDisabledButtons((prev) => ({ ...prev, [product._id]: true }));

    animationQueue.current = animationQueue.current
      .then(() => flyToCart(imgRef))
      .then(() => {
        addToCart(
          {
            _id: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
          },
          1
        );

        premiumToast.success(`${product.name} added to cart!`);
        openCart(); // ✅ auto open drawer
      })
      .finally(() => {
        setDisabledButtons((prev) => ({
          ...prev,
          [product._id]: false,
        }));
      });
  };

  // ================= UI =================
  return (
    <section className="relative min-h-screen overflow-hidden px-4 sm:px-6 lg:px-10 py-20 text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* BLOBS */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* HEADER */}
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
          Featured Products
        </h2>

        <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
          Browse premium subscriptions, digital products & exclusive deals.
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 mx-6 sm:mx-16">

        {/* SKELETON */}
        {loading &&
          Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-4"
            >
              <div className="w-24 h-24 bg-white/10 rounded-lg"></div>
              <div className="w-24 h-3 bg-white/10 rounded"></div>
              <div className="w-16 h-3 bg-white/10 rounded"></div>
            </div>
          ))}

        {/* PRODUCTS */}
        {products.map((product) => (
          <div
            key={product._id}
            onClick={() => handleNavigate(product)}
            className="group relative cursor-pointer p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/40 to-cyan-400/40"
          >
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-4 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_15px_40px_rgba(59,130,246,0.4)]">

              {/* GLOW */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur-xl rounded-2xl"></div>

              {/* WISHLIST */}
              {isAuthenticated && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product);
                  }}
                  className={`absolute top-3 right-3 z-20 w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-md border transition
                  ${
                    isWishlisted(product._id)
                      ? "bg-red-500/20 border-red-400 text-red-500"
                      : "bg-white/10 border-white/20 text-white"
                  }`}
                >
                  <FaHeart
                    className={
                      isWishlisted(product._id)
                        ? "fill-red-500"
                        : ""
                    }
                  />
                </button>
              )}

              {/* IMAGE */}
              <div className="relative z-10 w-24 h-24 flex items-center justify-center">
                <img
                  ref={(el) => (imgRefs.current[product._id] = el)}
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition"
                />
              </div>

              {/* NAME */}
              <h3 className="text-white text-sm font-semibold text-center z-10">
                {product.name}
              </h3>

              {/* PRICE */}
              <p className="text-blue-400 font-bold text-sm z-10">
                Rs. {Math.round(product.price).toLocaleString()}
              </p>

              {/* ADD BUTTON */}
              {isAuthenticated && (
                <button
                  onClick={(e) => handleAddToCart(product, e)}
                  disabled={disabledButtons[product._id]}
                  className={`z-10 flex items-center gap-2 px-3 py-2 text-xs rounded-lg border border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 transition
                  ${
                    disabledButtons[product._id]
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  <FaShoppingCart />
                  Add
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ANIMATIONS */}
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

        .animate-blob1 { animation: blob1 18s infinite; }
        .animate-blob2 { animation: blob2 22s infinite; }
        .animate-blob3 { animation: blob3 26s infinite; }

        @keyframes blob1 {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(40px,60px); }
        }

        @keyframes blob2 {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(-50px,-40px); }
        }

        @keyframes blob3 {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(30px,-50px); }
        }
      `}</style>
    </section>
  );
}

export default Products;