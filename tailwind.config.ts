import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "on-surface-variant": "#c2c6d6",
        "surface-container-high": "#222a3d",
        "surface-dim": "#0b1326",
        "on-primary-container": "#00285d",
        "on-error": "#690005",
        "on-primary-fixed": "#001a42",
        "tertiary-fixed-dim": "#ffb786",
        "on-tertiary-fixed": "#311400",
        "error-container": "#93000a",
        "on-error-container": "#ffdad6",
        "secondary-container": "#571bc1",
        primary: "#adc6ff",
        "on-surface": "#dae2fd",
        "on-secondary-fixed-variant": "#5516be",
        "on-tertiary-container": "#461f00",
        "on-tertiary": "#502400",
        "on-secondary-fixed": "#23005c",
        "secondary-fixed-dim": "#d0bcff",
        "surface-tint": "#adc6ff",
        "inverse-primary": "#005ac2",
        "surface-variant": "#2d3449",
        "surface-container": "#171f33",
        outline: "#8c909f",
        "on-secondary-container": "#c4abff",
        "primary-fixed-dim": "#adc6ff",
        "on-primary-fixed-variant": "#004395",
        "on-background": "#dae2fd",
        "inverse-on-surface": "#283044",
        "surface-bright": "#31394d",
        error: "#ffb4ab",
        "surface-container-lowest": "#060e20",
        tertiary: "#ffb786",
        "surface-container-highest": "#2d3449",
        "primary-fixed": "#d8e2ff",
        background: "#0b1326",
        "on-tertiary-fixed-variant": "#723600",
        surface: "#0b1326",
        "surface-container-low": "#131b2e",
        "inverse-surface": "#dae2fd",
        "tertiary-container": "#df7412",
        "outline-variant": "#424754",
        "primary-container": "#4d8eff",
        "secondary-fixed": "#e9ddff",
        "on-primary": "#002e6a",
        "tertiary-fixed": "#ffdcc6",
        "on-secondary": "#3c0091",
        secondary: "#d0bcff"
      },
      fontFamily: {
        headline: ["var(--font-manrope)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        label: ["var(--font-inter)", "sans-serif"]
      },
      borderRadius: {
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem"
      },
      boxShadow: {
        ambient: "0 20px 40px -12px rgba(0, 0, 0, 0.5)"
      }
    }
  },
  plugins: []
};

export default config;
