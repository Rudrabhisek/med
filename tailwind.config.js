/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      colors: {
        surface: {
          DEFAULT: "#060d1a",
          card: "#0c1628",
          elevated: "#111f35",
          border: "#1e3152",
          hover: "#1a2d4a",
        },
        brand: {
          50:  "#f0f9ff",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
        },
        medical: {
          green:  "#10b981",
          red:    "#ef4444",
          amber:  "#f59e0b",
          blue:   "#3b82f6",
          teal:   "#14b8a6",
          purple: "#8b5cf6",
        },
      },
      animation: {
        "fade-in":  "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.4s cubic-bezier(.16,1,.3,1) forwards",
        "scale-in": "scaleIn 0.3s cubic-bezier(.16,1,.3,1) forwards",
        pulse2: "pulse2 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(24px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        scaleIn: { from: { opacity: 0, transform: "scale(.95)" }, to: { opacity: 1, transform: "scale(1)" } },
        pulse2:  { "0%,100%": { opacity: 1 }, "50%": { opacity: .5 } },
      },
    },
  },
  plugins: [],
};
