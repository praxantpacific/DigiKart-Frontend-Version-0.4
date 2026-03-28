import React from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const { wishlist, addToCart, toggleWishlist } = useCart();

  return (
    <section className="py-20 bg-gradient-to-b from-[#020617] via-[#0b1445] to-[#020617] min-h-screen">

      <h1 className="text-white text-3xl font-bold text-center mb-12">
        Your Wishlist
      </h1>

      {wishlist.length === 0 && (
        <p className="text-gray-400 text-center">
          Your wishlist is empty ❤️
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 mx-6 sm:mx-16">

        {wishlist.map((product) => (

          <div
            key={product._id}
            className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/40 to-cyan-400/40"
          >

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-4 shadow-lg transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_15px_40px_rgba(59,130,246,0.4)]">

              {/* Image */}
              <div className="relative z-10 w-24 h-24 flex items-center justify-center rounded-lg bg-gradient-to-r from-white/10 to-white/5 group-hover:scale-110 transition">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />

              </div>

              {/* Name */}
              <h3 className="text-white text-sm font-semibold text-center">
                {product.name}
              </h3>

              {/* Price */}
              <p className="text-blue-400 font-bold text-sm">
                Rs. {Math.round(product.price).toLocaleString()}
              </p>

              {/* Buttons */}
              <div className="flex gap-3 mt-2">

                {/* Add to Cart */}
                <button
                  onClick={() => addToCart(product)}
                  className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg text-white text-xs font-semibold"
                >
                  <FaShoppingCart />
                  Add
                </button>

                {/* Remove from Wishlist */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="px-3 py-2 border border-red-400 text-red-500 rounded-lg"
                >
                  <FaHeart className="fill-red-500" />
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Wishlist;