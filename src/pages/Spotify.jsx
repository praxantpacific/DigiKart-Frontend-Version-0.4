"use client";

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Spotify() {
  const navigate = useNavigate();
  const { addToCart, openCart } = useCart();

  const plans = [
    {
      id: 1,
      name: "1 MONTH [INDIVIDUAL]",
      price: 149,
      oldPrice: 199,
    },
    {
      id: 2,
      name: "3 MONTHS [INDIVIDUAL]",
      price: 399,
      oldPrice: 599,
    },
    {
      id: 3,
      name: "6 MONTHS [FAMILY]",
      price: 799,
      oldPrice: 1200,
    },
    {
      id: 4,
      name: "12 MONTHS [FAMILY]",
      price: 1499,
      oldPrice: 2400,
    },
  ];

  const [selectedPlan, setSelectedPlan] = useState(plans[0]);
  const [qty, setQty] = useState(1);

  // ================= ORDER =================
  const handleOrder = () => {
    navigate("/payment", {
      state: {
        product: "Spotify Premium",
        plan: selectedPlan,
        quantity: qty,
        total: selectedPlan.price * qty,
      },
    });
  };

  // ================= ADD TO CART =================
  const handleAddToCart = () => {
    addToCart(
      {
        _id: `spotify-${selectedPlan.id}`, // ✅ IMPORTANT
        name: "Spotify Premium",
        plan: selectedPlan.name,
        price: selectedPlan.price,
        image: "/spotify.png",
      },
      qty
    );

    openCart();
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">

      {/* BACK */}
      <p
        className="text-gray-400 cursor-pointer mb-6 hover:text-white"
        onClick={() => navigate("/products")}
      >
        ← Back to Products
      </p>

      <div className="grid md:grid-cols-2 gap-10">

        {/* LEFT IMAGE */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex justify-center items-center">
          <img
            src="/spotify.png"
            alt="Spotify"
            className="w-[280px] object-contain"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h1 className="text-3xl font-bold mb-2">
            SPOTIFY PREMIUM
          </h1>

          <p className="text-green-400 mb-6">In Stock</p>

          {/* PLAN SELECT */}
          <div className="mb-6">
            <p className="mb-3 font-semibold">SELECT PLAN</p>

            <div className="space-y-3">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan)}
                  className={`cursor-pointer flex justify-between items-center px-5 py-4 rounded-xl border transition
                  ${
                    selectedPlan.id === plan.id
                      ? "bg-green-500/10 border-green-500"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <span>{plan.name}</span>

                  <div>
                    <span className="text-green-400 font-bold mr-2">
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
                className="w-10 h-10 rounded-full bg-white/10"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              >
                -
              </button>

              <span>{qty}</span>

              <button
                className="w-10 h-10 rounded-full bg-white/10"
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
            <p className="text-xl text-green-400 font-bold">
              Rs {selectedPlan.price * qty}
            </p>
          </div>

          {/* BUTTONS */}
          <button
            onClick={handleOrder}
            className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-3 rounded-full mb-4 transition"
          >
            🎧 ORDER NOW
          </button>

          <button
            onClick={handleAddToCart}
            className="w-full border border-green-500 text-green-500 py-3 rounded-full hover:bg-green-500/10 transition"
          >
            + ADD TO CART
          </button>

          <p className="text-xs text-gray-500 mt-4 text-center">
            Please read the description before ordering.
          </p>
        </div>
      </div>
    </div>
  );
}