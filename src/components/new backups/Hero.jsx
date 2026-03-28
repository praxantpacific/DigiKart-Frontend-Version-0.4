import React from "react";
import digikart from "../assets/digikart.webp";

function Hero() {
  return (
    <section className="mx-6 md:mx-10 mt-10 p-10 bg-[#0E153F]/70 backdrop-blur-lg rounded-2xl flex flex-col md:flex-row items-center justify-center gap-10 shadow-xl">
      
      {/* Centered Logo */}
      <div className="flex justify-center md:justify-start w-full md:w-auto">
        <img
          src={digikart}
          alt="DigiKart Nepal"
          className="w-48 h-48 md:w-56 md:h-56 object-contain rounded-2xl shadow-2xl"
        />
      </div>

      {/* Right Description */}
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Welcome to <span className="text-blue-400">DigiKart Nepal</span>
        </h1>

        <p className="text-gray-300 mb-6 text-lg md:text-xl max-w-lg mx-auto md:mx-0">
          Nepal’s trusted digital marketplace for Netflix, Prime Video, Spotify, YouTube Premium, and gaming gift cards. Instant delivery, secure payments, and seamless experience.
        </p>

        <button className="bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 rounded-lg text-white font-semibold shadow-lg hover:scale-105 transition transform">
          Browse Products
        </button>
      </div>

    </section>
  );
}

export default Hero;