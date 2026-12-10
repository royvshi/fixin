import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#6E42E5", hover: "#5A32CC", soft: "#F5F2FD" },
        ink: "#0F0F0F",
        muted: "#545454",
        line: "#E3E3E3",
        tile: "#F5F5F5",
        success: { DEFAULT: "#07794C", soft: "#E6F4EE" },
        star: "#572AC8",
        danger: "#C8102E",
      },
      borderRadius: { tile: "12px", card: "16px", btn: "8px" },
      boxShadow: {
        soft: "0 1px 4px rgba(0,0,0,.08)",
        lift: "0 6px 20px rgba(0,0,0,.10)",
        float: "0 8px 30px rgba(0,0,0,.18)",
      },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
      keyframes: {
        shimmer: { "100%": { transform: "translateX(100%)" } },
        shake: {
          "0%,100%": { transform: "translateX(0)" },
          "20%,60%": { transform: "translateX(-6px)" },
          "40%,80%": { transform: "translateX(6px)" },
        },
        pulseBadge: { "0%,100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.08)" } },
        progress: { from: { width: "0%" }, to: { width: "100%" } },
      },
      animation: {
        shimmer: "shimmer 1.4s infinite",
        shake: "shake .4s ease-in-out",
        pulseBadge: "pulseBadge 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
