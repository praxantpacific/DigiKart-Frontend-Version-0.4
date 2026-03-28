import React, { useState, useEffect } from "react";
import { FaCopy, FaUpload } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import productImages from "../data/productImages";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function PaymentCheck() {
  const location = useLocation();
  const state = location.state || {}; // fallback if navigated directly
  const products = state.products || [];
  const total = state.total || 0;
 const username = state.username || user?.name || "Guest";

  const [reference, setReference] = useState("");
  const [file, setFile] = useState(null);

  const fallbackLogo =
    "https://res.cloudinary.com/dixkag2ap/image/upload/v1773319580/digikart_y3ets8.webp";
  const QR =
    "https://res.cloudinary.com/dixkag2ap/image/upload/v1773492647/QR2_xltsix.jpg";

  useEffect(() => {
    const random = Math.floor(Math.random() * 10000) + 1;
    const code = `DN-${String(random).padStart(5, "0")}`;
    setReference(code);
  }, []);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const glass =
    "backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-lg";

  const handleFile = (e) => {
    const selected = e.target.files[0];
    if (selected) setFile(selected);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (dropped) setFile(dropped);
  };

  const handleSubmit = async () => {
    if (products.length === 0) {
      toast.error(
        "Oops! Payment didn’t go through - please add some products to your cart to continue."
      );
      return;
    }

    const formattedProducts = products.map((item) => ({
      id: item.id,
      title: item.title || item.name,
      plan: item.plan || "Standard Plan",
      quantity: item.quantity,
      price: item.price,
      image: item.image || productImages[item.title] || fallbackLogo,
    }));

    const formData = new FormData();
    formData.append("reference", reference);
    formData.append("total", total);
    formData.append("username", username); // forward username to backend
    formData.append("products", JSON.stringify(formattedProducts));

    if (file) formData.append("paymentProof", file);

    try {
      const response = await fetch("http://localhost:5000/api/orders/create", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to submit order");

      toast.success("Order submitted successfully!");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 flex justify-center">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="w-full max-w-6xl grid md:grid-cols-3 gap-6">

        {/* LEFT: Order Summary */}
        <div className={`${glass} p-6`}>
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

          {/* Display Username */}
          <p className="text-sm text-gray-400 mb-2">Customer:</p>
          <h3 className="text-white font-bold text-lg mb-4">{username}</h3>

          <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto">
            {products.map((item, index) => (
              <div
                key={item.id || index}
                className="flex justify-between items-center bg-white/5 p-3 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image || fallbackLogo}
                    alt={item.title}
                    className="w-8 h-8 object-contain rounded"
                    onError={(e) => (e.currentTarget.src = fallbackLogo)}
                  />
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-xs text-gray-400">{item.plan}</p>
                    <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="text-blue-400">
                  Rs. {Math.round(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 mt-4 pt-4 flex justify-between font-semibold">
            <span>Total</span>
            <span>Rs. {Math.round(total)}</span>
          </div>
        </div>

        {/* CENTER: QR Payment */}
        <div className={`${glass} p-6 flex flex-col items-center text-center`}>
          <h2 className="text-lg font-semibold mb-4">Scan to Pay</h2>

          <img
            src={QR}
            alt="QR Payment"
            className="w-56 h-56 object-contain mb-4 rounded-lg"
          />

          <div className="space-y-3 text-sm w-full">
            <div className="flex justify-between items-center bg-white/5 p-2 rounded">
              <span>Merchant:</span>
              <span className="font-medium">DigiKart Nepal</span>
            </div>

            <div className="flex justify-between items-center bg-white/5 p-2 rounded">
              <span>Phone:</span>
              <div className="flex items-center gap-2">
                <span>+977 9845813964</span>
                <FaCopy
                  className="cursor-pointer hover:text-blue-400"
                  onClick={() => copyToClipboard("+9779845813964")}
                />
              </div>
            </div>

            <div className="flex justify-between items-center bg-white/5 p-2 rounded">
              <span>Reference:</span>
              <div className="flex items-center gap-2">
                <span>{reference}</span>
                <FaCopy
                  className="cursor-pointer hover:text-blue-400"
                  onClick={() => copyToClipboard(reference)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Payment Proof */}
        <div className={`${glass} p-6 flex flex-col gap-4`}>
          <h2 className="text-lg font-semibold">Payment Instructions</h2>

          <ul className="text-sm text-gray-300 list-decimal pl-5 space-y-2">
            <li>Scan the QR code using your mobile banking app.</li>
            <li>Send the exact amount shown in the order summary.</li>
            <li>Upload the payment screenshot or receipt below.</li>
          </ul>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center cursor-pointer hover:bg-white/5 transition"
          >
            <label className="cursor-pointer flex flex-col items-center gap-2">
              <FaUpload className="text-xl text-gray-400" />
              <span className="text-sm text-gray-400">
                Drag a file or click to select one
              </span>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFile}
                className="hidden"
              />
            </label>

            {file && (
              <p className="text-xs mt-2 text-green-400">Selected: {file.name}</p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            className="mt-4 bg-green-500 hover:bg-green-600 transition text-white py-3 rounded-lg font-semibold shadow-lg"
          >
            I have paid
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentCheck;