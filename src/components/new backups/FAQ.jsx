import React from "react";

function FAQ() {
  const faqs = [
    {
      q: "How do I purchase a digital subscription like Netflix or Prime Video?",
      a: "You can purchase directly through the platform’s website or mobile app. Most services accept credit/debit cards, PayPal, and sometimes gift cards."
    },
    {
      q: "Can I cancel my subscription anytime?",
      a: "Yes, most platforms allow you to cancel anytime. Your access usually continues until the end of the billing cycle."
    },
    {
      q: "Will I get a refund if I cancel early?",
      a: "Generally, refunds are not provided for unused time. You retain access until the subscription period ends."
    },
    {
      q: "How do I manage multiple subscriptions?",
      a: "You can track them through your app store (Google Play, Apple App Store) or directly on each service’s account settings page."
    },
    {
      q: "Are digital subscriptions auto-renewed?",
      a: "Yes, by default subscriptions auto-renew unless you manually turn off auto-renewal in your account settings."
    },
    {
      q: "What are in-game purchases?",
      a: "These are digital items (skins, coins, boosts, etc.) bought inside a game. They are usually non-refundable and tied to your account."
    },
    {
      q: "Can I share in-game purchases across devices?",
      a: "Yes, if you log in with the same account on different devices, your purchases usually sync automatically."
    },
    {
      q: "What happens if I uninstall a game after making purchases?",
      a: "Your purchases remain linked to your account. Reinstalling the game and logging back in restores access."
    },
    {
      q: "Is it safe to store my card details for subscriptions?",
      a: "Most major platforms use secure payment gateways and encryption. However, you can use PayPal or gift cards if you prefer not to store card details."
    },
    {
      q: "How can I avoid unwanted charges?",
      a: "Regularly review your active subscriptions in your account settings or app store. Disable auto-renewal for services you don’t plan to continue."
    }
  ];

  return (
    <div className="py-16 px-6">
      <h2 className="text-4xl font-bold text-center mb-10 text-indigo-400">
        Frequently Asked Questions
      </h2>

      <div className="space-y-6 max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700"
          >
            <h3 className="text-lg font-semibold text-white mb-2">
              {index + 1}. {faq.q}
            </h3>
            <p className="text-gray-300">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;