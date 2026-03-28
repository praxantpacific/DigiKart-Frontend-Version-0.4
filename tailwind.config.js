/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        levitate: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        cartShake: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-10deg)" },
          "50%": { transform: "rotate(10deg)" },
          "75%": { transform: "rotate(-10deg)" },
        },
        bounceEntrance: {
          "0%": { transform: "translateY(-50px) scale(0.5)", opacity: "0" },
          "60%": { transform: "translateY(10px) scale(1.1)", opacity: "1" },
          "80%": { transform: "translateY(-5px) scale(0.95)" },
          "100%": { transform: "translateY(0) scale(1)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 10px cyan, 0 0 20px cyan" },
          "50%": { boxShadow: "0 0 20px cyan, 0 0 40px cyan" },
        },
        "levitate-pulse": {
          "0%, 100%": { transform: "translateY(0px) scale(1)" },
          "25%": { transform: "translateY(-4px) scale(1.02)" },
          "50%": { transform: "translateY(-6px) scale(1.04)" },
          "75%": { transform: "translateY(-4px) scale(1.02)" },
        },
        /* =========================
           COMBINED FLOATING GLOW
        ========================= */
        "magic-float": {
          "0%, 100%": { transform: "translateY(0px) scale(1)", boxShadow: "0 0 10px cyan, 0 0 20px cyan" },
          "25%": { transform: "translateY(-4px) scale(1.02)", boxShadow: "0 0 15px cyan, 0 0 30px cyan" },
          "50%": { transform: "translateY(-6px) scale(1.04)", boxShadow: "0 0 20px cyan, 0 0 40px cyan" },
          "75%": { transform: "translateY(-4px) scale(1.02)", boxShadow: "0 0 15px cyan, 0 0 30px cyan" },
        },
      },
      animation: {
        "levitate-fast": "levitate 1.5s ease-in-out infinite",
        "levitate-slow": "levitate 2.5s ease-in-out infinite",
        cartShake: "cartShake 0.5s ease-in-out",
        bounceEntrance: "bounceEntrance 0.8s ease-out",
        pingSlow: "ping 0.8s cubic-bezier(0, 0, 0.2, 1) 1",
        pulseGlow: "pulseGlow 1.5s ease-in-out infinite",
        "levitate-pulse": "levitate-pulse 1.5s ease-in-out infinite",
        /* =========================
           NEW MAGIC FLOAT ANIMATION
        ========================= */
        "magic-float": "magic-float 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
