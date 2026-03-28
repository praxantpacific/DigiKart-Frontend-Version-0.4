import React from "react";
import digikart from "../assets/digikart.webp";

function VipSection() {
  return (
    <section className="relative overflow-hidden px-4 sm:px-6 lg:px-10 py-16 text-white">

      {/* Animated Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* Floating Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* Glass Container */}
      <div className="relative max-w-6xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-10">

        {/* Left Content */}
        <div className="flex-1 text-center md:text-left">

          <h2 className="text-3xl sm:text-5xl font-bold mb-5 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
            Join DigiKart VIP
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl mx-auto md:mx-0">
            Unlock exclusive perks designed for frequent users. DigiKart VIP
            members enjoy priority support, early access to deals, and
            exclusive discounts across our digital marketplace.
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 max-w-xl mx-auto md:mx-0">
            {[
              "💰 Exclusive Discounts",
              "⚡ Priority Order Processing",
              "🎁 VIP-only Offers",
              "🕒 Faster Support Response",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-lg px-4 py-2 text-sm text-gray-200 hover:bg-white/10 transition"
              >
                {item}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 rounded-lg text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-300">
              Join Now
            </button>

            <button className="bg-white/10 border border-white/20 backdrop-blur-md px-6 py-3 rounded-lg text-white font-semibold hover:bg-white/20 transition">
              Learn Benefits
            </button>
          </div>

        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end w-full md:w-1/2">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 blur-2xl rounded-2xl opacity-70 group-hover:opacity-100 transition" />
            <img
              src={digikart}
              alt="DigiKart VIP"
              className="relative w-52 h-52 sm:w-64 sm:h-64 object-contain rounded-2xl shadow-2xl group-hover:scale-105 transition duration-300"
            />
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

export default VipSection;