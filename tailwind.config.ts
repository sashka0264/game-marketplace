import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#5C80FD",
          cta: "#4E75FF",
        },
        ink: {
          DEFAULT: "#36394A",
          500: "#6E7076",
          400: "#9E9DA4",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F7F7F7",
        },
        line: "#E8EBF0",
        rate: {
          green: "#1DB462",
          amber: "#E1B000",
          amberBg: "#FFE500",
          orange: "#FF8E26",
          red: "#FF5C5C",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        btn: "0 0 0 1px rgba(18,55,105,0.08), 0 1px 2px rgba(164,172,185,0.24)",
        cta: "0 0 0 1px #4665D2, 0 1px 2px rgba(57,89,204,0.5)",
        field:
          "0 0 0 1px rgba(9,25,72,0.13), 0 1px 2px rgba(18,55,105,0.08)",
        search:
          "0 0 0 1px rgba(17,38,66,0.08), 0 1px 2px rgba(153,161,176,0.16), 0 12px 24px -12px rgba(54,57,74,0.24)",
        knob: "0 2px 4px rgba(14,18,27,0.04), 0 4px 8px rgba(27,28,29,0.06)",
        modal: "0 24px 60px rgba(16, 24, 40, 0.18)",
        dropdown: "0 10px 30px rgba(16, 24, 40, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;