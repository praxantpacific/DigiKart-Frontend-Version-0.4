import React from "react";
import { FaTimes, FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function CartDrawer({ open, setOpen }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const total = cart
    .filter((item) => item.quantity > 0)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Check if at least one item has qty > 0
  const hasValidItems = cart.some((item) => item.quantity > 0);

  const glassBtn =
    "backdrop-blur-md bg-white/10 border border-white/20 text-white rounded-lg shadow-lg transition-all duration-300 hover:bg-white/20 hover:shadow-[0_0_10px_rgba(255,255,255,0.25)] active:scale-95";

  const handleCheckout = () => {
    const validItems = cart.filter((item) => item.quantity > 0);

    if (validItems.length === 0) return;

    setOpen(false);

    setTimeout(() => {
      navigate("/payment");
      window.scrollTo(0, 0);
    }, 350);
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <motion.div
        layoutId="checkout-panel"
        initial={false}
        animate={{ x: open ? 0 : 400 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 right-0 h-full bg-[#020617] border-l border-white/10 shadow-xl z-50 w-full sm:w-80 md:w-96"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-white/10">
          <h2 className="text-white font-semibold text-lg">Your Cart</h2>
          <button onClick={() => setOpen(false)} className={`${glassBtn} p-2`}>
            <FaTimes />
          </button>
        </div>

        {/* Cart Items */}
        <div className="p-5 flex flex-col gap-4 overflow-y-auto h-[70%] custom-scrollbar">
          <AnimatePresence>
            {cart.length === 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-gray-400 text-sm"
              >
                Your cart is empty
              </motion.p>
            )}

            {cart.map((item) => (
              <motion.div
                key={item._id}
                layout
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="flex items-center gap-3 bg-white/5 border border-white/10 p-3 rounded-lg backdrop-blur-md"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-contain flex-shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <p
                    className="text-white font-medium"
                    style={{
                      fontSize: "clamp(0.7rem, 1.2vw, 1rem)",
                      lineHeight: "1.2",
                      overflowWrap: "anywhere",
                    }}
                    title={item.name}
                  >
                    {item.name}
                  </p>
                  <p className="text-blue-400 text-xs">
                    Rs. {Math.round(item.price)}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => addToCart({ ...item, quantity: -1 })}
                    className={`${glassBtn} px-2 py-1`}
                  >
                    <FaMinus />
                  </button>

                  <motion.span
                    key={item.quantity}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-white font-semibold w-6 text-center"
                  >
                    {item.quantity}
                  </motion.span>

                  <button
                    onClick={() => addToCart({ ...item, quantity: 1 })}
                    className={`${glassBtn} px-2 py-1`}
                  >
                    <FaPlus />
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item._id)}
                  className={`${glassBtn} p-2 text-red-400 hover:text-red-300`}
                >
                  <FaTrash />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Section */}
        <div className="absolute bottom-0 left-0 w-full p-5 border-t border-white/10 flex flex-col gap-2">
          <div className="flex justify-between text-white mb-4">
            <span>Total</span>
            <span>Rs. {Math.round(total)}</span>
          </div>

          {/* Animated Checkout Button */}
          <AnimatePresence mode="wait">
            {hasValidItems && (
              <motion.button
                key="checkout"
                onClick={handleCheckout}
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="w-full text-center backdrop-blur-md bg-white/10 border border-white/20 text-white py-3 rounded-lg shadow-lg transition hover:bg-white/20 hover:shadow-[0_0_12px_rgba(255,255,255,0.25)]"
              >
                Proceed to Payment
              </motion.button>
            )}
          </AnimatePresence>

        </div>
      </motion.div>

      {/* Scrollbar Style */}
      <style>
        {`
          .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
          }

          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(0,0,50,0.1);
            border-radius: 10px;
          }

          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: linear-gradient(180deg, rgba(0,150,255,0.6), rgba(0,80,255,0.8));
            border-radius: 10px;
            backdrop-filter: blur(4px);
          }

          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(180deg, rgba(0,200,255,0.8), rgba(0,120,255,1));
          }
        `}
      </style>
    </>
  );
}

export default CartDrawer;