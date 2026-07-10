import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand — warm orange (from the Omnizon "omni" mark)
        brand: {
          DEFAULT: "#F26A21",
          50: "#FFF4EC",
          100: "#FFE6D5",
          200: "#FFC9A6",
          300: "#FFA871",
          400: "#FB8A45",
          500: "#F26A21",
          600: "#E1500C",
          700: "#BC3F0B",
          800: "#963311",
          900: "#792D13",
        },
        // Brand — cool blue (from the "zon" mark + "by omnigen")
        sky: {
          DEFAULT: "#1B87C9",
          50: "#EAF6FD",
          100: "#D0ECFA",
          200: "#A5D8F3",
          300: "#6EC0EA",
          400: "#3CA3DD",
          500: "#1B87C9",
          600: "#0E6BA8",
          700: "#0C5688",
          800: "#0E4970",
          900: "#103E5E",
        },
        // Neutral ink / paper
        ink: {
          DEFAULT: "#1B2A3A",
          soft: "#4A5B6E",
          muted: "#7B8A9A",
        },
        paper: "#FFFFFF",
        cloud: "#F5F9FC",
      },
      fontFamily: {
        sans: ["var(--font-noto)", "system-ui", "sans-serif"],
        display: ["var(--font-figtree)", "var(--font-noto)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(27, 42, 58, 0.12)",
        "soft-lg": "0 24px 70px -24px rgba(27, 42, 58, 0.20)",
        warm: "0 18px 50px -18px rgba(242, 106, 33, 0.35)",
        cool: "0 18px 50px -18px rgba(27, 135, 201, 0.30)",
        ring: "0 0 0 1px rgba(27, 42, 58, 0.06)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap)))" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-22px)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(20px, -30px) scale(1.06)" },
          "66%": { transform: "translate(-18px, 18px) scale(0.96)" },
        },
        "aurora-pan": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        marquee: "marquee var(--duration, 40s) linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards",
        shimmer: "shimmer 2.5s infinite",
        blob: "blob 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
