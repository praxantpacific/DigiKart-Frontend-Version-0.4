import { useState } from "react";
import { FaEnvelope, FaLock, FaTicketAlt, FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import digikart from "../assets/digikart.webp";
import { useAuth } from "../context/AuthContext";

export default function SignupCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [promo, setPromo] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { signup, saveUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = (email || "").trim();
    const trimmedPromo = promo.trim();

    // ✅ Validation
    if (!trimmedName || !trimmedEmail || !password) {
      return setError("All required fields must be filled");
    }
    if (!termsAccepted) {
      return setError("You must accept the User Agreement");
    }
    if (password.length < 6) {
      return setError("Password must be at least 6 characters");
    }
    if (password !== repeatPassword) {
      return setError("Passwords do not match");
    }

    setLoading(true);

    try {
      // Call signup API
      const data = await signup(trimmedName, trimmedEmail, password, trimmedPromo);

      // Save user locally
      saveUser(data, true);

      // 🎯 Role-based redirect
      if (data.role === "admin") {
        navigate("/admin/orders", { replace: true }); // Admin dashboard
      } else {
        navigate("/", { replace: true }); // Normal user homepage
      }

    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#0b1445] to-[#020617] px-6">
      <div className="max-w-5xl w-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl grid md:grid-cols-2 overflow-hidden">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col items-center justify-center p-12 text-center text-white bg-gradient-to-b from-[#0c1460]/60 to-[#030821]/60">
          <img src={digikart} className="w-40 rounded-xl mb-6 shadow-lg" alt="DigiKart Nepal"/>
          <h2 className="text-3xl font-bold mb-3">
            Welcome to <span className="text-blue-400">DigiKart</span>
          </h2>
          <p className="text-gray-300 max-w-sm">
            Buy Netflix, Spotify, YouTube Premium, Disney+ and other digital subscriptions instantly in Nepal.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 md:p-12 text-white">
          <h2 className="text-2xl font-semibold mb-6">Create Account</h2>

          {error && <p className="text-red-400 mb-4">{error}</p>}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* NAME */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg focus-within:border-blue-400 transition">
              <FaUser className="mr-3 text-gray-300" />
              <input
                type="text"
                placeholder="Full Name"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* EMAIL */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg focus-within:border-blue-400 transition">
              <FaEnvelope className="mr-3 text-gray-300" />
              <input
                type="email"
                placeholder="Enter Email"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg focus-within:border-blue-400 transition">
              <FaLock className="mr-3 text-gray-300" />
              <input
                type="password"
                placeholder="Enter Password"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* REPEAT PASSWORD */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg focus-within:border-blue-400 transition">
              <FaLock className="mr-3 text-gray-300" />
              <input
                type="password"
                placeholder="Repeat Password"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                value={repeatPassword}
                onChange={(e) => setRepeatPassword(e.target.value)}
              />
            </div>

            {/* PROMO */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg focus-within:border-blue-400 transition">
              <FaTicketAlt className="mr-3 text-gray-300" />
              <input
                type="text"
                placeholder="Promo Code (Optional)"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
              />
            </div>

            {/* TERMS */}
            <div className="flex items-start gap-2 text-sm text-gray-400">
              <input
                type="checkbox"
                className="mt-1"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
              />
              <span>
                I agree to the User Agreement & confirm I am at least 18 years old
              </span>
            </div>

            {/* REGISTER BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg disabled:opacity-50"
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-4">
            Already have an account?
          </p>

          <Link
            to="/login"
            className="w-full border border-blue-500 py-3 rounded-lg hover:bg-blue-500 text-center block transition mt-2"
          >
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
}