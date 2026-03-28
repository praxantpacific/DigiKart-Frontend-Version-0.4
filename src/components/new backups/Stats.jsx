import React from "react";

function Stats() {
  return (
    <section className="grid grid-cols-3 gap-6 mx-10 mt-6">
      <div className="bg-[#0E153F] p-6 rounded-xl text-center">
        <h3 className="text-3xl font-bold">10K+</h3>
        <p className="opacity-60">Happy Customers</p>
      </div>

      <div className="bg-[#0E153F] p-6 rounded-xl text-center">
        <h3 className="text-3xl font-bold">50+</h3>
        <p className="opacity-60">Digital Products</p>
      </div>

      <div className="bg-[#0E153F] p-6 rounded-xl text-center">
        <h3 className="text-3xl font-bold">Instant</h3>
        <p className="opacity-60">Delivery</p>
      </div>
    </section>
  );
}

export default Stats;