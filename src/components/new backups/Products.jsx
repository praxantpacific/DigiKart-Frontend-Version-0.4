import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

function Products() {


  const [products, setProducts] = useState([]);
const [wishlist, setWishlist] = useState([]);
const [loading, setLoading] = useState(true);

  // Fetch products from backend
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, []);

  // Toggle wishlist using product id
  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#020617] via-[#0b1445] to-[#020617]">

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 mx-6 sm:mx-16">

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
        {products.map((product) => (

          <div
  key={product._id}
  className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/40 to-cyan-400/40
  animate-[fadeIn_0.6s_ease]"
>

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-4 shadow-lg transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_15px_40px_rgba(59,130,246,0.4)]">

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur-xl rounded-2xl"></div>

              {/* Product Image */}
              <div className="relative z-10 w-24 h-24 flex items-center justify-center rounded-lg bg-gradient-to-r from-white/10 to-white/5 group-hover:scale-110 transition">

                <img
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

              {/* Buttons */}
              <div className="relative z-10 flex gap-3 mt-2">

                <button className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:opacity-90 rounded-lg text-white text-xs font-semibold transition shadow-md">
                  <FaShoppingCart />
                  Add
                </button>

                <button
                  onClick={() => toggleWishlist(product._id)}
                  className={`px-3 py-2 border rounded-lg transition transform active:scale-90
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

        ))}

      </div>

    </section>
  );
}

export default Products;