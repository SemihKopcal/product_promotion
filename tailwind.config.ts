import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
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
        // Device signal — the Hilotherm unit's warm yellow, used as a
        // sparing "active cooling / temperature" accent on the device page.
        signal: {
          DEFAULT: "#F5C518",
          50: "#FEF9E6",
          100: "#FDF0BF",
          400: "#FFD23F",
          500: "#F5C518",
          600: "#D9A400",
          700: "#A67C00",
        },
        // Cool steel for medical-tech surfaces
        steel: {
          50: "#F4F7FA",
          100: "#E7EDF3",
          200: "#D2DCE6",
          300: "#AEBDCC",
          400: "#7E90A3",
          500: "#5A6B7E",
        },
        // Omnivia — the 3rd product's own habitat palette (scoped to .omnivia,
        // flips light<->dark: apothecary paper by day, bioluminescent forest by night).
        ov: {
          bg: "rgb(var(--ov-bg) / <alpha-value>)",
          surface: "rgb(var(--ov-surface) / <alpha-value>)",
          ink: "rgb(var(--ov-ink) / <alpha-value>)",
          muted: "rgb(var(--ov-muted) / <alpha-value>)",
          lime: "rgb(var(--ov-lime) / <alpha-value>)",
          jade: "rgb(var(--ov-jade) / <alpha-value>)",
          plasma: "rgb(var(--ov-plasma) / <alpha-value>)",
          inkblock: "rgb(var(--ov-inkblock) / <alpha-value>)",
          limetext: "rgb(var(--ov-limetext) / <alpha-value>)",
        },
        // Neutral ink / paper — CSS-variable driven so they flip with theme.
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          soft: "rgb(var(--ink-soft) / <alpha-value>)",
          muted: "rgb(var(--ink-muted) / <alpha-value>)",
        },
        paper: "rgb(var(--paper) / <alpha-value>)",
        cloud: "rgb(var(--cloud) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        // shadcn-style semantic aliases (used by imported 21st.dev components)
        background: "rgb(var(--paper) / <alpha-value>)",
        foreground: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--cloud) / <alpha-value>)",
        "muted-foreground": "rgb(var(--ink-muted) / <alpha-value>)",
        border: "rgb(var(--ink) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-noto)", "system-ui", "sans-serif"],
        display: ["var(--font-figtree)", "var(--font-noto)", "sans-serif"],
        // Omnivia's four voices
        "ov-display": ["var(--font-fraunces)", "Georgia", "serif"],
        "ov-grotesk": ["var(--font-anton)", "Impact", "sans-serif"],
        "ov-body": ["var(--font-manrope)", "system-ui", "sans-serif"],
        "ov-mono": ["var(--font-jbmono)", "ui-monospace", "monospace"],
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
