import React, { useState } from "react";
import ProductSearch from "../components/ProductSearch";
import { FaChevronDown } from "react-icons/fa";

function FAQ({ searchResults = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      q: "How do I purchase a digital subscription like Netflix or Prime Video?",
      a: "You can purchase directly through the platform’s website or mobile app. Most services accept credit/debit cards, PayPal, and sometimes gift cards.",
    },
    {
      q: "Can I cancel my subscription anytime?",
      a: "Yes, most platforms allow you to cancel anytime. Your access usually continues until the end of the billing cycle.",
    },
    {
      q: "Will I get a refund if I cancel early?",
      a: "Generally, refunds are not provided for unused time. You retain access until the subscription period ends.",
    },
    {
      q: "How do I manage multiple subscriptions?",
      a: "You can track them through your app store (Google Play, Apple App Store) or directly on each service’s account settings page.",
    },
    {
      q: "Are digital subscriptions auto-renewed?",
      a: "Yes, by default subscriptions auto-renew unless you manually turn off auto-renewal in your account settings.",
    },
    {
      q: "What are in-game purchases?",
      a: "These are digital items (skins, coins, boosts, etc.) bought inside a game. They are usually non-refundable and tied to your account.",
    },
    {
      q: "Can I share in-game purchases across devices?",
      a: "Yes, if you log in with the same account on different devices, your purchases usually sync automatically.",
    },
    {
      q: "What happens if I uninstall a game after making purchases?",
      a: "Your purchases remain linked to your account. Reinstalling the game and logging back in restores access.",
    },
    {
      q: "Is it safe to store my card details for subscriptions?",
      a: "Most major platforms use secure payment gateways and encryption. However, you can use PayPal or gift cards if you prefer not to store card details.",
    },
    {
      q: "How can I avoid unwanted charges?",
      a: "Regularly review your active subscriptions in your account settings or app store. Disable auto-renewal for services you don’t plan to continue.",
    },
  ];

  return (
    <section className="relative pt-10 px-6 min-h-screen overflow-hidden text-white">

      {/* 🌌 Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />

      {/* 💫 Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {searchResults && searchResults.length > 0 ? (
        <ProductSearch searchResults={searchResults} />
      ) : (
        <>
          {/* Title */}
          <h2 className="text-3xl sm:text-5xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
              Frequently Asked Questions
            </span>
          </h2>

          {/* Glass Container */}
          <div className="max-w-4xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-4">

            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl transition overflow-hidden"
                >
                  {/* QUESTION */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-white/10 transition"
                  >
                    <h3 className="text-lg font-semibold">
                      {index + 1}. {faq.q}
                    </h3>

                    <FaChevronDown
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-blue-400" : "text-gray-400"
                      }`}
                    />
                  </button>

                  {/* ANSWER (Animated) */}
                  <div
                    className={`px-5 text-gray-300 transition-all duration-500 ease-in-out ${
                      isOpen ? "max-h-40 opacity-100 pb-5" : "max-h-0 opacity-0"
                    } overflow-hidden`}
                  >
                    <p className="leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              );
            })}

          </div>
        </>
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
    </section>
  );
}

export default FAQ;