import { FaEnvelope, FaLock, FaTicketAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import digikart from "../assets/digikart.webp";

export default function SignupCard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#0b1445] to-[#020617] px-6">

      <div className="max-w-5xl w-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl grid grid-cols-2 overflow-hidden">

        {/* LEFT SIDE */}
        <div className="flex flex-col items-center justify-center p-12 text-center text-white bg-gradient-to-b from-[#0c1460]/60 to-[#030821]/60">

          <img
            src={digikart}
            className="w-40 rounded-xl mb-6 shadow-lg"
            alt="DigiKart Nepal"
          />

          <h2 className="text-3xl font-bold mb-3">
            Welcome to <span className="text-blue-400">DigiKart</span>
          </h2>

          <p className="text-gray-300 max-w-sm">
            Buy Netflix, Spotify, YouTube Premium, Disney+ and other digital
            subscriptions instantly in Nepal.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="p-12 text-white">

          <h2 className="text-2xl font-semibold mb-8">Create Account</h2>

          <div className="space-y-5">

            {/* EMAIL */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg focus-within:border-blue-400 focus-within:shadow-[0_0_10px_rgba(59,130,246,0.6)] transition">
              <FaEnvelope className="mr-3 text-gray-300"/>
              <input
                type="email"
                placeholder="Enter Email"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
              />
            </div>

            {/* PASSWORD */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg focus-within:border-blue-400 focus-within:shadow-[0_0_10px_rgba(59,130,246,0.6)] transition">
              <FaLock className="mr-3 text-gray-300"/>
              <input
                type="password"
                placeholder="Enter Password"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
              />
            </div>

            {/* REPEAT PASSWORD */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg focus-within:border-blue-400 focus-within:shadow-[0_0_10px_rgba(59,130,246,0.6)] transition">
              <FaLock className="mr-3 text-gray-300"/>
              <input
                type="password"
                placeholder="Repeat Password"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
              />
            </div>

            {/* PROMO */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg focus-within:border-blue-400 focus-within:shadow-[0_0_10px_rgba(59,130,246,0.6)] transition">
              <FaTicketAlt className="mr-3 text-gray-300"/>
              <input
                type="text"
                placeholder="Promo Code"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
              />
            </div>

            {/* TERMS */}
            <div className="flex items-start gap-2 text-sm text-gray-400">
              <input type="checkbox" className="mt-1"/>
              <span>
                I agree to the User Agreement & confirm I am at least 18 years old
              </span>
            </div>

            {/* REGISTER BUTTON */}
            <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg">
              Register
            </button>

            <p className="text-center text-gray-400 text-sm">
              Already have an account?
            </p>

            {/* LOGIN BUTTON */}
            <Link
              to="/login"
              className="w-full border border-blue-500 py-3 rounded-lg hover:bg-blue-500 text-center block transition"
            >
              Log In
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}