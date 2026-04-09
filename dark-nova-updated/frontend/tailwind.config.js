/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* ===== BRAND COLORS ===== */
        primary: {
          DEFAULT: "#800000",     // Logo maroon
          light: "#a83232",
          dark: "#5c0000",
        },

        /* ===== UI COLORS ===== */
        secondary: "#8601012b",
        accent: "#38bdf8",

        /* ===== TEXT COLORS ===== */
        text: {
          DEFAULT: "#111111",
          muted: "#6b7280",
          light: "#94a3b8",
        },

        /* ===== BACKGROUND ===== */
        background: {
          light: "#ffffff",
          soft: "#f9fafb",
          dark: "#111827",
        },

        /* ===== BORDER ===== */
        border: {
          light: "#e5e7eb",
          dark: "#374151",
        },
      },

      boxShadow: {
        primaryGlow: "0 0 15px rgba(128, 0, 0, 0.5)",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};