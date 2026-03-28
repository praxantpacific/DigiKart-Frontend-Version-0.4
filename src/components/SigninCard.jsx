import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa"; 
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import digikart from "../assets/digikart.webp";
import { useAuth } from "../context/AuthContext";


export default function SigninCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login, saveUser } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      return setError("Please fill all fields");
    }

    setLoading(true);

    try {
      const data = await login(email, password);
      saveUser(data, remember);

      if (data.role === "admin") {
        navigate("/admin/orders", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    }

    setLoading(false);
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
        <div className="flex flex-col items-center justify-center p-10 text-center bg-white/5 border-r border-white/10">

          <div className="relative group mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-400/30 blur-2xl rounded-2xl opacity-70 group-hover:opacity-100 transition" />
            <img src={digikart} className="relative w-36 rounded-xl shadow-2xl group-hover:scale-105 transition duration-300" alt="DigiKart Nepal"/>
          </div>

          <h2 className="text-3xl font-bold mb-3">
            Welcome back to{" "}
            <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
              DigiKart
            </span>
          </h2>

          <p className="text-gray-300 max-w-sm">
            Log in to manage your subscriptions like Netflix, Spotify, YouTube Premium and more.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-10">

          <h2 className="text-2xl font-semibold mb-8">Sign In</h2>

          {error && (
            <div className="mb-4 text-red-400 font-medium animate-pulse">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleLogin}>

            {/* EMAIL */}
            <div className="flex items-center bg-white/5 border border-white/10 px-4 py-3 rounded-lg transition backdrop-blur-md
              focus-within:border-blue-400 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.6)]">
              <FaEnvelope className="mr-3 text-gray-300"/>
              <input
                type="email"
                placeholder="Enter Email"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="flex items-center bg-white/5 border border-white/10 px-4 py-3 rounded-lg transition backdrop-blur-md
  focus-within:border-blue-400 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.6)]">

  <FaLock className="mr-3 text-gray-300"/>

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Enter Password"
    className="bg-transparent outline-none w-full text-white placeholder-gray-400"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />

  {/* 👁 Toggle */}
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="ml-3 text-gray-300 hover:text-white transition"
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </button>
</div>

            {/* REMEMBER */}
            <div className="flex items-center justify-between text-sm text-gray-400">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                />
                Remember me
              </label>

              <span className="hover:text-blue-400 cursor-pointer transition">
                Forgot password?
              </span>
            </div>

            {/* PRIMARY BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 transition-transform duration-300 disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-center text-gray-400 text-sm mt-2">
              Don't have an account?
            </p>

            {/* SECONDARY BUTTON */}
            <Link
              to="/register"
              className="w-full bg-white/10 border border-white/20 backdrop-blur-md py-3 rounded-lg text-center block font-semibold hover:bg-white/20 transition"
            >
              Sign Up
            </Link>

          </form>
        </div>
      </div>

      {/* Animations (same as Hero) */}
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