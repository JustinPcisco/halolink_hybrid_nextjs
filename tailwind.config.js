module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0a",
        bgsurface: "#111111",
        bglight: "#181818",
        bgsubtle: "#1e1e1e",
        card: "#141414",
        gold: "#F7B500",
        goldLight: "#FFCC33",
        goldSoft: "#FFD766",
        goldMuted: "#D4A017",
        amberDark: "#E89B00",
        accent: "#F7B500",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
        "4xl": "1.5rem",
      },
      boxShadow: {
        glow: "0 0 40px -12px rgba(247, 181, 0, 0.15)",
        "glow-lg": "0 0 60px -15px rgba(247, 181, 0, 0.2)",
        diffuse: "0 20px 40px -15px rgba(0, 0, 0, 0.3)",
        glass:
          "0 0 0 1px rgba(255, 255, 255, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
      },
      animation: {
        "shimmer": "shimmer 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.6" },
        },
      },
    },
  },
  plugins: [],
};
