import React from "react";
import digikart from "../assets/digikart.webp";

function VipSection() {
  return (
    <section className="mx-10 mt-10 bg-[#0E153F] rounded-2xl p-10 flex justify-between items-center">
      <div>
        <h2 className="text-3xl font-bold">Join DigiKart VIP</h2>
        <p className="opacity-70 mt-2">Get special discounts and exclusive offers.</p>
        <button className="mt-5 bg-indigo-600 px-6 py-3 rounded-lg">Join Now</button>
      </div>

      <img
            src={digikart}
            className="w-40 rounded-xl mb-6 shadow-lg"
            alt="DigiKart Nepal"
          />
    </section>
  );
}

export default VipSection;