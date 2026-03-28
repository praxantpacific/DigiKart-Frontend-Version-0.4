import React, { useEffect } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaDiscord } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  useEffect(() => {
    const footer = document.querySelector(".dk-footer");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          footer.classList.add("reveal");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(footer);
  }, []);

  return (
    <>
      <footer className="dk-footer relative overflow-hidden px-4 sm:px-6 lg:px-10 py-16 text-white">

        {/* Animated Background */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

        {/* Floating Blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

        {/* Glass Container */}
        <div className="relative max-w-7xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl">

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Brand */}
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
                DigiKart Nepal
              </h2>

              <p className="text-gray-300 text-sm mt-4 leading-relaxed">
                Nepal's most trusted digital marketplace for streaming,
                gaming, software and gift cards with instant delivery and
                secure transactions.
              </p>

              {/* Socials */}
              <div className="flex gap-3 mt-5">
                {[
                  FaFacebookF,
                  FaInstagram,
                  FaWhatsapp,
                  FaDiscord
                ].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 border border-white/20 backdrop-blur-md text-gray-300 hover:text-white hover:bg-white/20 hover:border-white/30 transition"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="hover:text-white transition cursor-pointer">Streaming</li>
                <li className="hover:text-white transition cursor-pointer">PC Games</li>
                <li className="hover:text-white transition cursor-pointer">Gift Cards</li>
                <li className="hover:text-white transition cursor-pointer">Software</li>
                <li className="hover:text-white transition cursor-pointer">Udemy Courses</li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="hover:text-white transition cursor-pointer">How It Works</li>
                <li className="hover:text-white transition cursor-pointer">FAQ</li>
                <li className="hover:text-white transition cursor-pointer">Refund Policy</li>
                <li className="hover:text-white transition cursor-pointer">Customer Support</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>📱 Viber / WhatsApp</li>
                <li>💬 Messenger</li>
                <li>📧 support@digikart.com</li>
                <li>🕐 9AM – 9PM</li>
              </ul>

              {/* Payment Methods */}
              <div className="flex flex-wrap gap-2 mt-5">
                {["eSewa", "Khalti", "IME Pay", "ConnectIPS"].map((pay, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-gray-300 backdrop-blur-md"
                  >
                    {pay}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-gray-400">
            © {year} DigiKart Nepal — All rights reserved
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

      </footer>
    </>
  );
}

export default Footer;