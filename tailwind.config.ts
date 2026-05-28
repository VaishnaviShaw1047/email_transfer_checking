import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: {
          50: "#f7f7f5",
          100: "#e7e7e2",
          200: "#cfcec6",
          500: "#6f716b",
          800: "#252723",
          900: "#171916",
          950: "#0b0d0b"
        },
        ledger: {
          50: "#effcf7",
          100: "#d8f7ea",
          300: "#80e6bd",
          500: "#17b877",
          600: "#0d925e",
          800: "#07583d"
        },
        signal: {
          cyan: "#5bdde8",
          amber: "#f7b84b",
          rose: "#ee6b7a"
        }
      },
      boxShadow: {
        glow: "0 0 80px rgba(23, 184, 119, 0.18)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.24)"
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"]
      }
    }
  },
  plugins: []
};

export default config;
