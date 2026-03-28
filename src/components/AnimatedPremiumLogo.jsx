import React from "react";
import { useAuth } from "../context/AuthContext";

export default function AnimatedPremiumLogo() {
  const { user } = useAuth();

  const isAdmin = user?.role === "admin";

  return (
    <div className="relative flex items-center justify-center cursor-pointer group">

      {/* 🌈 Gradient Text */}
      <span
        className="
          bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500
          bg-[length:200%_200%]
          bg-clip-text text-transparent
          animate-gradient

          text-2xl sm:text-3xl md:text-4xl font-extrabold
          tracking-wide

          transition-all duration-300
          group-hover:brightness-125
          group-hover:scale-105
          group-hover:drop-shadow-[0_5px_25px_rgba(255,255,255,0.45)]
        "
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {isAdmin ? "DigiKart Admin" : "DigiKart Nepal"}
      </span>

      {/* ✨ Subtle Glow Aura */}
      <div className="absolute inset-0 -z-10 blur-2xl opacity-50 group-hover:opacity-80 transition duration-500 
        bg-gradient-to-r from-yellow-400/30 via-pink-400/30 to-purple-500/30 rounded-full" />

      {/* 🎞️ Animations */}
      <style jsx>{`
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradientMove 8s ease infinite;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}