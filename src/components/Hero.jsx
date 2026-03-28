import React from "react";
import digikart from "../assets/digikart.webp";

function Hero() {
  return (
    <section className="relative overflow-hidden px-4 sm:px-6 lg:px-10 py-16 text-white">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* Floating Blur Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* Glass Container */}
      <div className="relative max-w-6xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-10">

        {/* Image */}
        <div className="flex justify-center md:justify-start w-full md:w-1/2">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-400/30 blur-2xl rounded-2xl opacity-70 group-hover:opacity-100 transition" />
            <img
              src={digikart}
              alt="DigiKart Nepal"
              className="relative w-52 h-52 sm:w-64 sm:h-64 object-contain rounded-2xl shadow-2xl group-hover:scale-105 transition duration-300"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-center md:text-left">

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-5">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
              DigiKart Nepal
            </span>
          </h1>

          {/* Description */}
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl mx-auto md:mx-0">
            Your all-in-one digital marketplace for subscriptions, gift cards,
            and online services in Nepal. We provide{" "}
            <span className="text-white font-medium">instant delivery</span>,
            secure transactions, and a smooth shopping experience tailored for modern users.
          </p>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 max-w-xl mx-auto md:mx-0">
            {[
              "⚡ Instant Delivery",
              "🔒 Secure Payments",
              "💰 Affordable Pricing",
              "🕒 24/7 Support",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-lg px-4 py-2 text-sm text-gray-200 hover:bg-white/10 transition"
              >
                {item}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 rounded-lg text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-300">
              Browse Products
            </button>

            <button className="bg-white/10 border border-white/20 backdrop-blur-md px-6 py-3 rounded-lg text-white font-semibold hover:bg-white/20 transition">
              Learn More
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

        .animate-blob1 {
          animation: blobFloat1 18s ease-in-out infinite;
        }

        .animate-blob2 {
          animation: blobFloat2 22s ease-in-out infinite;
        }

        .animate-blob3 {
          animation: blobFloat3 26s ease-in-out infinite;
        }

        @keyframes blobFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, 60px) scale(1.1); }
        }

        @keyframes blobFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, -40px) scale(1.15); }
        }

        @keyframes blobFloat3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -50px) scale(1.1); }
        }
      `}</style>

    </section>
  );
}

export default Hero;