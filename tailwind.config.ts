import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        indigo: { DEFAULT: "#3B3B98", deep: "#2A2A72", soft: "#5B5BD6" },
        porcelain: "#F7F8FC", amber: "#F5A524", lavender: "#C7C9F4",
        edu: { green: "#1FBF75", red: "#E5484D", yellow: "#F5A524" },
        graphite: "#2B2D42"
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] }
    }
  },
  plugins: []
};
export default config;
