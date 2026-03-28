import React, { useState, useEffect, useRef } from "react";
import api from "../api/axios";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { flyToCart } from "../utils/flyToCart";
import { premiumToast } from "../utils/premiumToast";
import { useAuth } from "../context/AuthContext"; // ⚡ Make sure you have an Auth context

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [disabledButtons, setDisabledButtons] = useState({});

  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const { user, isAuthenticated } = useAuth(); // 🔹 Get auth status
  const imgRefs = useRef({});
  let animationQueue = useRef(Promise.resolve());

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    if (!isAuthenticated) return; // 🔹 prevent adding to cart if not logged in

    const imgRef = imgRefs.current[product._id];
    if (!imgRef) return;

    setDisabledButtons((prev) => ({ ...prev, [product._id]: true }));

    animationQueue.current = animationQueue.current
      .then(() => flyToCart(imgRef))
      .then(() => {
        addToCart(product);
        premiumToast.success(`${product.name} added to cart!`, product._id);
      })
      .finally(() => {
        setDisabledButtons((prev) => ({ ...prev, [product._id]: false }));
      });
  };

  return (
    <section className="relative min-h-screen overflow-hidden px-4 sm:px-6 lg:px-10 py-20 text-white">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* Floating Blur Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* Gradient Header */}
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
          Featured Products
        </h2>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Browse our instant digital products, gift cards, and subscriptions tailored for DigiKart Enthusiasts.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 mx-6 sm:mx-16">

        {/* Skeleton Loader */}
        {loading &&
          Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-4"
            >
              <div className="w-24 h-24 rounded-lg bg-white/10"></div>
              <div className="w-24 h-3 bg-white/10 rounded"></div>
              <div className="w-16 h-3 bg-white/10 rounded"></div>
            </div>
          ))}

        {/* Products */}
        {products.map((product) => (
          <div
            key={product._id}
            className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/40 to-cyan-400/40 animate-[fadeIn_0.6s_ease]"
          >
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-4 shadow-lg transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_15px_40px_rgba(59,130,246,0.4)]">

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur-xl rounded-2xl"></div>

              {/* Wishlist Button */}
              {isAuthenticated && (
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`absolute top-3 right-3 z-20 w-9 h-9 flex items-center justify-center
                    rounded-full backdrop-blur-md border transition-all duration-300
                    shadow-md hover:scale-110 active:scale-95
                    ${isWishlisted(product._id)
                      ? "bg-red-500/20 border-red-400 text-red-500"
                      : "bg-white/10 border-white/20 text-white hover:border-red-400"
                    }`}
                >
                  <FaHeart
                    className={`transition-all duration-300 ${isWishlisted(product._id) ? "fill-red-500 text-red-500" : ""}`}
                  />
                </button>
              )}

              {/* Product Image */}
              <div className="relative z-10 w-24 h-24 flex items-center justify-center rounded-lg bg-gradient-to-r from-white/10 to-white/5 group-hover:scale-110 transition">
                <img
                  ref={(el) => (imgRefs.current[product._id] = el)}
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain drop-shadow-lg"
                />
              </div>

              {/* Product Name */}
              <h3 className="relative z-10 text-white text-sm font-semibold text-center">
                {product.name}
              </h3>

              {/* Product Price */}
              <p className="relative z-10 text-blue-400 font-bold text-sm">
                Rs. {Math.round(product.price).toLocaleString()}
              </p>

              {/* Add To Cart */}
              {isAuthenticated && (
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={disabledButtons[product._id]}
                  className={`relative z-10 flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold rounded-lg shadow-lg hover:bg-white/20 transition mt-2
                    ${disabledButtons[product._id] ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <FaShoppingCart />
                  Add
                </button>
              )}

            </div>
          </div>
        ))}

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
        .animate-blob1 { animation: blobFloat1 18s ease-in-out infinite; }
        .animate-blob2 { animation: blobFloat2 22s ease-in-out infinite; }
        .animate-blob3 { animation: blobFloat3 26s ease-in-out infinite; }

        @keyframes blobFloat1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,60px) scale(1.1); } }
        @keyframes blobFloat2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-50px,-40px) scale(1.15); } }
        @keyframes blobFloat3 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(30px,-50px) scale(1.1); } }
      `}</style>
    </section>
  );
}

export default Products;