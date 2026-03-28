"use client";

import React from "react";
import { FaTimes, FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

function CartDrawer() {
  const {
    cart,
    addToCart,
    removeFromCart,
    isCartOpen,
    closeCart,
  } = useCart();

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const hasItems = cart.length > 0;

  const glassBtn =
    "backdrop-blur-md bg-white/10 border border-white/20 text-white rounded-lg shadow-lg transition-all duration-300 hover:bg-white/20 active:scale-95";

  const handleCheckout = () => {
    if (!hasItems) return;

    closeCart();

    setTimeout(() => {
      navigate("/payment");
      window.scrollTo(0, 0);
    }, 300);
  };

  return (
    <>
      {/* OVERLAY */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* DRAWER */}
      <motion.div
        initial={false}
        animate={{ x: isCartOpen ? 0 : 420 }}
        transition={{ duration: 0.35 }}
        className="fixed top-0 right-0 h-full w-full sm:w-80 md:w-96 z-50
        bg-white/5 backdrop-blur-2xl border-l border-white/10 shadow-2xl"
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-5 border-b border-white/10">
          <h2 className="text-white text-lg font-semibold">
            Your Cart
          </h2>

          <button onClick={closeCart} className={`${glassBtn} p-2`}>
            <FaTimes />
          </button>
        </div>

        {/* ITEMS */}
        <div className="p-5 flex flex-col gap-4 overflow-y-auto h-[70%]">
          <AnimatePresence>
            {cart.length === 0 && (
              <motion.p
                className="text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Your cart is empty
              </motion.p>
            )}

            {cart.map((item) => (
              <motion.div
                key={item._id}
                layout
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                className="flex gap-3 items-center bg-white/5 border border-white/10 p-3 rounded-lg"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-contain"
                />

                <div className="flex-1">
                  <p className="text-white text-sm font-medium">
                    {item.name}
                  </p>
                  <p className="text-blue-400 text-xs">
                    Rs. {item.price}
                  </p>
                </div>

                {/* QTY */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => addToCart(item, -1)}
                    className={`${glassBtn} px-2 py-1`}
                  >
                    <FaMinus />
                  </button>

                  <span className="text-white w-5 text-center">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => addToCart(item, 1)}
                    className={`${glassBtn} px-2 py-1`}
                  >
                    <FaPlus />
                  </button>
                </div>

                {/* REMOVE */}
                <button
                  onClick={() => removeFromCart(item._id)}
                  className={`${glassBtn} p-2 text-red-400`}
                >
                  <FaTrash />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* FOOTER */}
        <div className="absolute bottom-0 w-full p-5 border-t border-white/10">
          <div className="flex justify-between text-white mb-4">
            <span>Total</span>
            <span>Rs. {Math.round(total)}</span>
          </div>

          {hasItems && (
            <button
              onClick={handleCheckout}
              className="w-full bg-white/10 border border-white/20 text-white py-3 rounded-lg hover:bg-white/20 transition"
            >
              Proceed to Payment
            </button>
          )}
        </div>
      </motion.div>
    </>
  );
}

export default CartDrawer;