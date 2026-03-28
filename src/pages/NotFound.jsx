import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 sm:px-6 lg:px-10 py-20 text-white flex flex-col justify-center items-center">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* Floating Blur Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* Glassmorphic Error Box with levitate animation */}
      <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 sm:p-16 text-center shadow-2xl max-w-xl animate-levitate">
        <h1 className="text-6xl sm:text-8xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent mb-4">
          404
        </h1>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">Page Not Found</h2>
        <p className="text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
      </div>

      {/* Continue to Website Button */}
      <Link
        to="/"
        className="mt-auto mb-10 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-lg font-semibold shadow-lg hover:bg-white/20 transition"
      >
        Continue to Website
      </Link>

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

        .animate-blob1 { animation: blobFloat1 18s ease-in-out infinite; }
        .animate-blob2 { animation: blobFloat2 22s ease-in-out infinite; }
        .animate-blob3 { animation: blobFloat3 26s ease-in-out infinite; }

        @keyframes blobFloat1 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(40px,60px) scale(1.1); }
        }
        @keyframes blobFloat2 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-50px,-40px) scale(1.15); }
        }
        @keyframes blobFloat3 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(30px,-50px) scale(1.1); }
        }

        .animate-levitate {
          animation: levitate 4s ease-in-out infinite;
        }
        @keyframes levitate {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}

export default NotFound;