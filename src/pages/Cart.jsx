import React from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

function Cart() {
  const { cart, addToCart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="min-h-[80vh] p-6 md:p-16 bg-gradient-to-b from-[#020617] via-[#0b1445] to-[#020617]">
      <h1 className="text-white text-3xl font-bold mb-8">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-400 text-lg">
          Your cart is empty.{" "}
          <Link to="/products" className="text-blue-400 underline">
            Browse Products
          </Link>
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-8 flex flex-col gap-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl shadow-lg"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-contain rounded-lg bg-white/10 p-2"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <h2 className="text-white font-semibold">{item.name}</h2>
                    <p className="text-blue-400 font-bold">Rs. {Math.round(item.price)}</p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => addToCart({ ...item, quantity: -1 })}
                        className="p-2 rounded border border-white/20 text-white/70 hover:text-white transition"
                      >
                        <FaMinus />
                      </button>

                      <motion.span
                        key={item.quantity} // animates on quantity change
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="text-white px-3"
                      >
                        {item.quantity}
                      </motion.span>

                      <button
                        onClick={() => addToCart(item)}
                        className="p-2 rounded border border-white/20 text-white/70 hover:text-white transition"
                      >
                        <FaPlus />
                      </button>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="ml-4 p-2 rounded border border-red-400 text-red-400 hover:text-red-500 transition"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary / Checkout */}
          <div className="md:col-span-4 flex flex-col gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl shadow-lg">
            <h2 className="text-white text-2xl font-semibold">Summary</h2>

            <div className="flex justify-between text-white/80 text-lg">
              <span>Items ({cart.length})</span>
              <span>Rs. {Math.round(total)}</span>
            </div>

            <div className="flex justify-between text-white/80 text-lg">
              <span>Shipping</span>
              <span>Rs. 0</span>
            </div>

            <div className="border-t border-white/10 mt-4 pt-4 flex justify-between text-white font-bold text-xl">
              <span>Total</span>
              <span>Rs. {Math.round(total)}</span>
            </div>

            <button className="mt-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart;