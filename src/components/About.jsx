import React from "react";
import ProductSearch from "../components/ProductSearch";

function About({ searchResults = [] }) {
  return (
    <div className="relative min-h-screen overflow-hidden px-4 sm:px-6 lg:px-10 py-10 text-white">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* Floating Blur Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* Content Wrapper */}
      {searchResults && searchResults.length > 0 ? (
        <ProductSearch searchResults={searchResults} />
      ) : (
        <section className="relative max-w-6xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
          
          {/* Header Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
              About DigiKart Nepal
            </h2>
            <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Your trusted digital marketplace for instant subscriptions, gift cards,
              and online services tailored for Nepal. We focus on speed, security,
              affordability, and a seamless user experience.
            </p>
          </div>

          {/* Mission + Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:bg-white/10 transition">
              <h3 className="text-xl font-semibold mb-3">🎯 Our Mission</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                To simplify digital access for Nepali users by providing instant,
                reliable, and affordable digital products with local payment support.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:bg-white/10 transition">
              <h3 className="text-xl font-semibold mb-3">🚀 Our Vision</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                To become Nepal’s leading digital commerce platform, empowering users
                with global digital services at their fingertips.
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "⚡ Instant Delivery",
                desc: "Receive your digital products immediately after successful payment.",
              },
              {
                title: "🔒 Secure Payments",
                desc: "Multiple trusted payment methods with high-level transaction security.",
              },
              {
                title: "🕒 24/7 Support",
                desc: "Dedicated customer support to assist you anytime, anywhere.",
              },
              {
                title: "💰 Best Pricing",
                desc: "Competitive pricing tailored for affordability in Nepal.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg 
                hover:scale-[1.04] hover:bg-white/10 transition-all duration-300 shadow-lg"
              >
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Trust Section */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-semibold mb-3">🤝 Why Choose DigiKart?</h3>
            <p className="text-gray-300 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
              We combine reliability, speed, and user-first design to ensure every
              transaction is smooth. Whether you're buying subscriptions, gift cards,
              or digital services, DigiKart Nepal is built to deliver trust and convenience.
            </p>
          </div>

        </section>
      )}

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
    </div>
  );
}

export default About;