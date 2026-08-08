/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        secondary: "#7C3AED",
        accent: "#06B6D4",

        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",

        background: "#F8FAFC",
        surface: "#FFFFFF",

        dark: "#0F172A",
        muted: "#64748B",
      },

      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },

      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },

      boxShadow: {
        premium: "0 12px 40px rgba(99,102,241,0.15)",
        glass: "0 8px 32px rgba(31,38,135,0.12)",
        card: "0 10px 30px rgba(15,23,42,0.08)",
      },

      backgroundImage: {
        hero: "linear-gradient(135deg,#6366F1 0%,#7C3AED 50%,#9333EA 100%)",

        success:
          "linear-gradient(135deg,#22C55E,#16A34A)",

        sunset:
          "linear-gradient(135deg,#F59E0B,#FB7185)",

        glass:
          "linear-gradient(135deg,rgba(255,255,255,.65),rgba(255,255,255,.35))",
      },

      animation: {
        float: "float 4s ease-in-out infinite",
        pulseSlow: "pulse 3s infinite",
        fadeUp: "fadeUp .6s ease",
        bounceSlow: "bounce 2s infinite",
      },

      keyframes: {
        float: {
          "0%,100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },

        fadeUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0px)",
          },
        },
      },
    },
  },

  plugins: [],
};