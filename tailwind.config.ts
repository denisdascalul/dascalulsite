import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f8f8f7",
          100: "#ececea",
          200: "#dcdcd7",
          600: "#4f5560",
          700: "#3f444d",
          900: "#1f2329"
        },
        accent: "#a66b2f"
      },
      boxShadow: {
        card: "0 8px 24px rgba(17, 24, 39, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
