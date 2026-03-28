"use client";

import { useState, useEffect } from "react";

// Skeleton Component
function Skeleton({ className }) {
  return (
    <div
      className={`animate-pulse bg-white/10 rounded-lg ${className}`}
    />
  );
}

export default function ProductPage() { 
  const [data, setData] = useState(null);
  const [selected, setSelected] = useState(0);
  const [qty, setQty] = useState(1);

  // Fetch data from backend API
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/product/single"); // replace with your API endpoint
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);

  // 🔹 SKELETON LOADING STATE
  if (!data) {
    return (
      <div className="relative min-h-screen overflow-hidden px-6 py-10 text-white flex gap-10">
        {/* 🌌 Animated Background */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

        {/* 🔮 Floating Blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

        {/* LEFT IMAGE SKELETON */}
        <Skeleton className="w-[450px] h-[400px]" />

        {/* RIGHT PANEL SKELETON */}
        <div className="flex-1 max-w-xl space-y-6">
          {/* Title & Stock */}
          <Skeleton className="h-10 w-3/4 rounded-xl" />
          <Skeleton className="h-6 w-1/4 rounded-xl" />

          {/* Plan cards */}
          <div className="space-y-3 mt-4">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex justify-between items-center p-4 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-lg">
                <Skeleton className="h-6 w-2/3 rounded-lg" />
                <Skeleton className="h-6 w-20 rounded-lg" />
              </div>
            ))}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mt-6">
            <Skeleton className="w-10 h-10 rounded-full" />
            <Skeleton className="w-6 h-6 rounded-full" />
            <Skeleton className="w-10 h-10 rounded-full" />
          </div>

          {/* Summary box */}
          <div className="mt-6 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-lg space-y-2">
            <Skeleton className="h-6 w-3/4 rounded-lg" />
            <Skeleton className="h-6 w-1/2 rounded-lg" />
            <Skeleton className="h-8 w-1/3 rounded-lg" />
          </div>

          {/* Buttons */}
          <Skeleton className="h-12 w-full mt-6 rounded-full" />
          <Skeleton className="h-12 w-full mt-4 rounded-full" />
        </div>

        {/* 🎬 Animations */}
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

          @keyframes blobFloat1 {
            0%,100% { transform: translate(0,0) scale(1); }
            50% { transform: translate(40px,60px) scale(1.1); }
          }
          @keyframes blobFloat2 {
            0%,100% { transform: translate(0,0) scale(1); }
            50% { transform: translate(-50px,-40px) scale(1.15); }
          }
          @keyframes blobFloat3 {
            0%,100% { transform: translate(0,0) scale(1); }
            50% { transform: translate(30px,-50px) scale(1.1); }
          }
        `}</style>
      </div>
    );
  }

  // 🔹 DATA IS READY
  const { product, plans } = data;
  const selectedPlan = plans[selected];
  const total = selectedPlan.price * qty;

  return (
    <div className="relative min-h-screen overflow-hidden px-6 py-10 text-white flex gap-10">
      {/* 🌌 Animated Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* 🔮 Floating Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* LEFT IMAGE */}
      <div className="w-[450px] rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl bg-white/5 border border-white/10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover bg-black p-10"
        />
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 max-w-xl backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-8">

        {/* TITLE */}
        <h1 className="text-3xl font-bold tracking-wide bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
          {product.name.toUpperCase()}
        </h1>

        <p className={`mt-2 ${product.inStock ? "text-green-400" : "text-red-400"}`}>
          {product.inStock ? "In Stock" : "Out of Stock"}
        </p>

        {/* SELECT PLAN */}
        <h2 className="mt-6 mb-3 font-semibold">SELECT PLAN</h2>
        <div className="space-y-3">
          {plans.map((plan, i) => (
            <div
              key={i}
              onClick={() => setSelected(i)}
              className={`flex justify-between items-center p-4 rounded-2xl cursor-pointer
              backdrop-blur-lg bg-white/5 border transition-all duration-300 shadow-lg
              ${
                selected === i
                  ? "border-orange-400 bg-orange-500/10 scale-[1.03]"
                  : "border-white/10 hover:border-white/20 hover:bg-white/10 hover:scale-[1.02]"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition
                  ${selected === i ? "border-orange-400" : "border-gray-500"}`}
                >
                  {selected === i && (
                    <div className="w-2 h-2 bg-orange-400 rounded-full" />
                  )}
                </div>
                <span>{plan.name}</span>
              </div>

              <div className="text-orange-400 font-semibold">
                Rs {plan.price.toLocaleString()}
                <span className="text-gray-500 line-through ml-2 text-sm">
                  Rs {plan.old.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* QUANTITY */}
        <h2 className="mt-6 mb-3 font-semibold">QUANTITY</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setQty(q => Math.max(1, q - 1))}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-all active:scale-90"
          >
            -
          </button>
          <span className="text-lg">{qty}</span>
          <button
            onClick={() => setQty(q => q + 1)}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-all active:scale-90"
          >
            +
          </button>
        </div>

        {/* SUMMARY */}
        <div className="mt-6 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-lg">
          <div className="flex justify-between">
            <span>Selected Plan:</span>
            <span>{selectedPlan.name}</span>
          </div>
          <div className="flex justify-between mt-2">
            <span>Quantity:</span>
            <span>{qty}</span>
          </div>
          <div className="flex justify-between mt-3 text-orange-400 font-bold text-lg">
            <span>Total:</span>
            <span>Rs {total.toLocaleString()}</span>
          </div>
        </div>

        {/* BUTTONS */}
        <button
          onClick={() => alert("Order placed")}
          className="mt-6 w-full py-4 rounded-full font-semibold text-black
          bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500
          hover:opacity-90 transition-all duration-300 active:scale-95 shadow-xl"
        >
          🛒 ORDER NOW
        </button>

        <button
          onClick={() => alert("Added to cart")}
          className="mt-4 w-full py-4 rounded-full border border-white/20 text-white
          backdrop-blur-lg bg-white/5
          hover:bg-white/10 hover:scale-[1.02]
          transition-all duration-300 active:scale-95"
        >
          + ADD TO CART
        </button>

      </div>
    </div>
  );
}