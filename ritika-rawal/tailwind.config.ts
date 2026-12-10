import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { navy: "#0F172A", royal: "#2563EB", gold: "#F59E0B", paper: "#F8FAFC", muted: "#64748B" },
      fontFamily: {
        heading: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter Variable", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Fraunces Variable", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
