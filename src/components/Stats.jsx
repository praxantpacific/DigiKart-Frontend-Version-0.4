import React from "react";

function Stats() {
  return (
    <section className="relative overflow-hidden px-4 sm:px-6 lg:px-10 py-12 text-white">

      {/* Background Gradient */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* Floating Blobs */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* Content Wrapper */}
      <div className="relative max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
          Trusted by Thousands
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-sm sm:text-base leading-relaxed">
          DigiKart Nepal is growing rapidly as a reliable digital marketplace.
          Our platform is built on trust, speed, and customer satisfaction,
          delivering seamless digital experiences across Nepal.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {[
            {
              value: "10K+",
              label: "Happy Customers",
              desc: "Users who trust DigiKart for fast and secure digital purchases.",
            },
            {
              value: "50+",
              label: "Digital Products",
              desc: "A growing catalog of subscriptions, gift cards, and services.",
            },
            {
              value: "Instant",
              label: "Delivery",
              desc: "Automated systems ensure immediate delivery after payment.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl 
              shadow-lg hover:scale-[1.04] hover:bg-white/10 transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-white/5 pointer-events-none" />

              <h3 className="text-3xl font-bold mb-2">{item.value}</h3>
              <h4 className="text-lg font-semibold mb-2 text-white/90">
                {item.label}
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

        {/* Bottom Note */}
        <div className="mt-12">
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Built with reliability and performance in mind, DigiKart continues to
            expand its ecosystem to serve more users with better digital solutions.
          </p>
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

export default Stats;