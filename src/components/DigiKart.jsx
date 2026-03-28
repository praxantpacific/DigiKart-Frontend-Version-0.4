import React from "react";

export default function AnimatedPremiumLogo() {
  return (
    <div className="relative flex items-center justify-center cursor-pointer group">

      {/* 🔥 Glow Aura (NEW - like Hero image glow) */}
      <div className="absolute inset-0 blur-2xl opacity-60 group-hover:opacity-100 transition duration-500 
        bg-gradient-to-r from-blue-500/40 via-pink-500/40 to-yellow-400/40 rounded-full" />

      {/* 🌈 Logo Text */}
      <h1
        className="relative text-2xl sm:text-3xl md:text-4xl font-extrabold 
        text-transparent bg-clip-text 
        bg-[linear-gradient(90deg,#60a5fa,#a78bfa,#f472b6,#facc15,#60a5fa)]
        bg-[length:300%_300%]
        animate-gradient-premium

        tracking-wide
        drop-shadow-[0_5px_20px_rgba(255,255,255,0.25)]

        transition-all duration-500
        group-hover:scale-110
        group-hover:drop-shadow-[0_8px_30px_rgba(255,255,255,0.45)]
        group-hover:brightness-125
        "
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <span className="text-yellow-300">D</span>
        <span>igi</span>
        <span className="text-pink-400">K</span>
        <span>art Nepal</span>
      </h1>

      {/* ✨ Shine Sweep */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-[-100%] w-[200%] h-full 
          bg-gradient-to-r from-transparent via-white/30 to-transparent 
          skew-x-[-20deg] opacity-0 group-hover:opacity-100 
          group-hover:animate-shine" />
      </div>

      {/* 🎞️ Animations */}
      <style jsx>{`
        @keyframes gradient-premium {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-gradient-premium {
          animation: gradient-premium 6s ease infinite;
        }

        @keyframes shine {
          0% { left: -100%; }
          100% { left: 100%; }
        }

        .animate-shine {
          animation: shine 1.2s ease forwards;
        }
      `}</style>
    </div>
  );
}