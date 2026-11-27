import type { Config } from "tailwindcss";

const config: Config = {
  // hover styles apply only on devices that really hover (mouse) — fixes "stuck" hover on phones/tablets
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      screens: { xs: "400px", "3xl": "1800px" },
      colors: {
        // Navy blue brand colour (matches the reference "Reala." design)
        primary: {
          DEFAULT: "#0B3B73",
          50: "#EEF4FB",
          100: "#DCE8F7",
          200: "#B9D1EF",
          400: "#2E7BD6",
          600: "#0A3262",
          700: "#082A52",
        },
        navy: "#0E1526",
        ink: {
          DEFAULT: "#0F1A2E",
          soft: "#3A475C",
          muted: "#7A8599",
        },
        mist: {
          50: "#F8F9FB",
          100: "#F1F3F6",
          200: "#E6E9EE",
          300: "#D3D8E0",
        },
        star: "#F5A623",
        gold: "#F2A900",
        leaf: "#2E9E5B",
        sky: "#2E8BFF",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(120deg, #0B3B73 0%, #1F6FD1 100%)",
        "navy-gradient": "linear-gradient(135deg, #0E1526 0%, #0B3B73 100%)",
      },
      boxShadow: {
        soft: "0 24px 60px -24px rgba(11, 59, 115, 0.35)",
        card: "0 8px 30px -10px rgba(15, 26, 46, 0.14)",
        glow: "0 14px 30px -10px rgba(11, 59, 115, 0.55)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(30px,-20px) scale(1.12)" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        blob: "blob 12s ease-in-out infinite",
        "spin-slow": "spinSlow 24s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
