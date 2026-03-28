import React from "react";

export default function AnimatedPremiumLogo() {
  return (
    <div className="flex items-center justify-center cursor-pointer group">
      {/* Animated Gradient Logo */}
      <h1
        className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent 
                   bg-clip-text bg-gradient-to-r from-indigo-400 via-pink-500 to-yellow-400 
                   tracking-wide drop-shadow-[0_3px_10px_rgba(255,255,255,0.3)]
                   animate-gradient-x transition-all duration-500 group-hover:brightness-125"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <span className="text-yellow-300 font-extrabold tracking-normal">D</span>
        <span>igi</span>
        <span className="text-pink-400 font-extrabold tracking-normal">K</span>
        <span>art Nepal</span>
      </h1>

      {/* Gradient Animation & Hover Shine */}
      <style>
        {`
          @keyframes gradient-x {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .animate-gradient-x {
            background-size: 200% 200%;
            animation: gradient-x 4s ease infinite;
          }

          /* Optional: subtle shine overlay on hover */
          .group:hover h1::after {
            content: "";
            position: absolute;
            top: 0; left: -50%;
            width: 200%;
            height: 100%;
            background: linear-gradient(120deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0.2) 100%);
            transform: skewX(-20deg);
            animation: shine 1s forwards;
          }

          @keyframes shine {
            0% { left: -50%; }
            100% { left: 100%; }
          }
        `}
      </style>
    </div>
  );
}