import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#080912",
        panel: "#101322",
        cyanfx: "#00e5ff",
        pinkfx: "#ff3df2",
        limefx: "#b8ff4d",
        amberfx: "#ffbf47"
      },
      boxShadow: {
        neon: "0 0 24px rgba(0,229,255,.25), 0 0 52px rgba(255,61,242,.16)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
