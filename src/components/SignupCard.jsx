import { useState } from "react";
import { FaEnvelope, FaLock, FaTicketAlt, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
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
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const { signup, saveUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = (email || "").trim();
    const trimmedPromo = promo.trim();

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
      const data = await signup({
        name: trimmedName,
        email: trimmedEmail,
        password,
        promo: trimmedPromo,
      });

      saveUser(data, true);

      if (data.role === "admin") {
        navigate("/admin/orders", { replace: true });
      } else {
        navigate("/", { replace: true });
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
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden text-white">

      {/* 🌌 Background (Hero style) */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#050816] via-[#0E153F] to-[#050816] animate-gradient" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob1" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob2" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob3" />

      {/* 🧊 Glass Container */}
      <div className="relative max-w-5xl w-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl grid md:grid-cols-2 overflow-hidden">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col items-center justify-center p-10 text-center bg-white/5 border-r border-white/10">

          <div className="relative group mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-400/30 blur-2xl rounded-2xl opacity-70 group-hover:opacity-100 transition" />
            <img src={digikart} className="relative w-36 rounded-xl shadow-2xl group-hover:scale-105 transition duration-300" alt="DigiKart Nepal"/>
          </div>

          <h2 className="text-3xl font-bold mb-3">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
              DigiKart
            </span>
          </h2>

          <p className="text-gray-300 max-w-sm">
            Buy Netflix, Spotify, YouTube Premium, Disney+ and other digital subscriptions instantly in Nepal.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 md:p-12 text-white">

          <h2 className="text-2xl font-semibold mb-6">Create Account</h2>

          {error && <p className="text-red-400 mb-4 animate-pulse">{error}</p>}

          <form className="space-y-5" onSubmit={handleSubmit}>

            {/* NAME */}
            <div className="flex items-center bg-white/5 border border-white/10 px-4 py-3 rounded-lg backdrop-blur-md transition
              focus-within:border-blue-400 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.6)]">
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
            <div className="flex items-center bg-white/5 border border-white/10 px-4 py-3 rounded-lg backdrop-blur-md transition
              focus-within:border-blue-400 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.6)]">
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
           <div className="flex items-center bg-white/5 border border-white/10 px-4 py-3 rounded-lg backdrop-blur-md transition
  focus-within:border-blue-400 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.6)]">

  <FaLock className="mr-3 text-gray-300" />

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Enter Password"
    className="bg-transparent outline-none w-full text-white placeholder-gray-400"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="ml-3 text-gray-300 hover:text-white transition"
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </button>
</div>

            {/* REPEAT PASSWORD */}
           <div className="flex items-center bg-white/5 border border-white/10 px-4 py-3 rounded-lg backdrop-blur-md transition
  focus-within:border-blue-400 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.6)]">

  <FaLock className="mr-3 text-gray-300" />

  <input
    type={showRepeatPassword ? "text" : "password"}
    placeholder="Repeat Password"
    className="bg-transparent outline-none w-full text-white placeholder-gray-400"
    value={repeatPassword}
    onChange={(e) => setRepeatPassword(e.target.value)}
  />

  <button
    type="button"
    onClick={() => setShowRepeatPassword(!showRepeatPassword)}
    className="ml-3 text-gray-300 hover:text-white transition"
  >
    {showRepeatPassword ? <FaEyeSlash /> : <FaEye />}
  </button>
</div>

            {/* PROMO */}
            <div className="flex items-center bg-white/5 border border-white/10 px-4 py-3 rounded-lg backdrop-blur-md transition
              focus-within:border-blue-400 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.6)]">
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
                className="mt-1 accent-blue-500"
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
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 transition-transform duration-300 disabled:opacity-50"
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-4">
            Already have an account?
          </p>

          <Link
            to="/login"
            className="w-full bg-white/10 border border-white/20 backdrop-blur-md py-3 rounded-lg text-center block font-semibold hover:bg-white/20 transition mt-2"
          >
            Log In
          </Link>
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