"use client";
import netflixImg from "../assets/netflix2.png"; // relative to Netflix.jsx
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { flyToCart } from "../utils/flyToCart";
import { useAuth } from "../context/AuthContext";

export default function Netflix({ username = "Guest" }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, openCart } = useCart();
  const imgRefs = useRef({});
  const animationQueue = useRef(Promise.resolve());
  const [selectedPlan, setSelectedPlan] = useState({
    id: 1,
    name: "1 MONTH [SHARED]",
    price: 299,
    oldPrice: 399,
  });
  const [qty, setQty] = useState(1);
  const [disabled, setDisabled] = useState(false);

  const plans = [
    { id: 1, name: "1 MONTH [SHARED]", price: 299, oldPrice: 399 },
    { id: 2, name: "1 MONTH [PRIVATE]", price: 499, oldPrice: 599 },
    { id: 3, name: "1 MONTH [FULL ACCOUNT]", price: 1999, oldPrice: 2500 },
    { id: 4, name: "12 MONTHS [PRIVATE]", price: 3999, oldPrice: 7199 },
  ];

  // Navigate to payment page with username
 
  const handleOrder = () => {
  navigate("/payment", {
    state: {
      username: user?.name || "Guest", // ✅ REAL USERNAME FROM NAVBAR/AUTH
      products: [
        {
          id: selectedPlan.id,
          title: "Netflix Premium",
          plan: selectedPlan.name,
          price: selectedPlan.price,
          quantity: qty,
          image:
            "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Logonetflix.png/512px-Logonetflix.png",
        },
      ],
      total: selectedPlan.price * qty,
    },
  });
};

  // Add to cart with fly animation
  const handleAddToCart = () => {
    if (disabled) return;
    setDisabled(true);

    const imgRef = imgRefs.current["netflix-logo"];
    if (imgRef) {
      animationQueue.current = animationQueue.current
        .then(() => flyToCart(imgRef))
        .then(() => {
          addToCart({
            id: selectedPlan.id,
            title: "Netflix Premium",
            plan: selectedPlan.name,
            price: selectedPlan.price,
            quantity: qty,
            image:
              "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Logonetflix.png/512px-Logonetflix.png",
          });
          openCart();
        })
        .finally(() => setDisabled(false));
    } else {
      addToCart({
        id: selectedPlan.id,
        title: "Netflix Premium",
        plan: selectedPlan.name,
        price: selectedPlan.price,
        quantity: qty,
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Logonetflix.png/512px-Logonetflix.png",
      });
      openCart();
      setDisabled(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden text-white">
      {/* Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* Glass Container */}
      <div className="relative max-w-6xl w-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-8">
        {/* Back */}
        <p
          className="text-gray-400 cursor-pointer mb-6 hover:text-white"
          onClick={() => navigate("/")}
        >
          ← Back to Products
        </p>

        <div className="grid md:grid-cols-2 gap-10 items-center">
         {/* LEFT IMAGE */}
{/* LEFT IMAGE */}
<div className="flex justify-center items-center">
  <img
    ref={(el) => (imgRefs.current["netflix-logo"] = el)}
    src={netflixImg}
    alt="Netflix"
    className="w-[220px] sm:w-[260px] object-contain drop-shadow-[0_0_25px_rgba(255,0,0,0.6)]"
  />
</div>

          {/* RIGHT CONTENT */}
          <div className="space-y-6">
            <h1 className="text-3xl font-bold mb-2">NETFLIX PREMIUM PROFILE</h1>
            <p className="text-green-400 mb-6">In Stock</p>

            {/* PLAN SELECT */}
            <div className="mb-6">
              <p className="mb-3 font-semibold">SELECT PLAN</p>
              <div className="space-y-3">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan)}
                    className={`cursor-pointer flex justify-between items-center px-5 py-4 rounded-xl border transition-all ${
                      selectedPlan.id === plan.id
                        ? "bg-yellow-500/10 border-yellow-500"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <span>{plan.name}</span>
                    <div>
                      <span className="text-yellow-400 font-bold mr-2">
                        Rs {plan.price}
                      </span>
                      <span className="line-through text-gray-500 text-sm">
                        Rs {plan.oldPrice}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* QUANTITY */}
            <div className="mb-6">
              <p className="mb-3 font-semibold">QUANTITY</p>
              <div className="flex items-center gap-4">
                <button
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                >
                  -
                </button>
                <span>{qty}</span>
                <button
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition"
                  onClick={() => setQty((prev) => prev + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* SUMMARY */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-5 mb-6">
              <p className="text-sm text-gray-400">Selected Plan:</p>
              <p className="mb-2">{selectedPlan.name}</p>
              <p className="text-sm text-gray-400">Quantity:</p>
              <p className="mb-2">{qty}</p>
              <p className="text-sm text-gray-400">Total:</p>
              <p className="text-xl text-yellow-400 font-bold">
                Rs {selectedPlan.price * qty}
              </p>
            </div>

            {/* BUTTONS */}
            <button
              onClick={handleOrder}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 transition-transform duration-300 mb-4"
            >
              🛒 ORDER NOW
            </button>
            <button
              onClick={handleAddToCart}
              disabled={disabled}
              className={`w-full bg-white/10 border border-white/20 backdrop-blur-md py-3 rounded-lg font-semibold hover:bg-white/20 transition ${
                disabled ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              + ADD TO CART
            </button>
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