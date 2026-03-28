import React from "react";

function About() {
  return (
    <section className="mx-10 mt-10 bg-[#0E153F] rounded-2xl p-10 grid grid-cols-2 gap-10">
      <div>
        <h2 className="text-2xl font-bold mb-4">About DigiKart Nepal</h2>
        <p className="opacity-70">
          DigiKart Nepal provides affordable digital
          subscriptions and gift cards for Nepali users.
          We deliver products instantly after payment
          and support multiple Nepali payment methods.
        </p>
      </div>

     <div className="grid grid-cols-2 gap-6">
  {/* Instant Delivery */}
  <div className="p-5 rounded-lg flex items-center justify-center 
                  bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500
                  shadow-lg hover:scale-105 transition-transform duration-300">
    <span className="text-white font-semibold text-center text-lg">
      ⚡ Instant Digital Delivery
    </span>
  </div>

  {/* Secure Payments */}
  <div className="p-5 rounded-lg flex items-center justify-center 
                  bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600
                  shadow-lg hover:scale-105 transition-transform duration-300">
    <span className="text-white font-semibold text-center text-lg">
      🔒 Secure & Reliable Payments
    </span>
  </div>

  {/* 24/7 Support */}
  <div className="p-5 rounded-lg flex items-center justify-center 
                  bg-gradient-to-r from-green-400 via-teal-400 to-cyan-500
                  shadow-lg hover:scale-105 transition-transform duration-300">
    <span className="text-white font-semibold text-center text-lg">
      🕒 24/7 Customer Support
    </span>
  </div>

  {/* Affordable Prices */}
  <div className="p-5 rounded-lg flex items-center justify-center 
                  bg-gradient-to-r from-pink-500 via-pink-600 to-purple-700
                  shadow-lg hover:scale-105 transition-transform duration-300">
    <span className="text-white font-semibold text-center text-lg">
      💰 Best Prices Guaranteed
    </span>
  </div>
</div>
    </section>
  );
}

export default About;