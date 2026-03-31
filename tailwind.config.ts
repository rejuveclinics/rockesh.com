import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#fafaf3",
          bright: "#fafaf3",
          dim: "#dadad4",
          tint: "#5f5e5e",
          variant: "#e3e3dc",
          "container-lowest": "#ffffff",
          "container-low": "#f4f4ed",
          container: "#eeeee7",
          "container-high": "#e8e9e2",
          "container-highest": "#e3e3dc",
        },
        primary: {
          DEFAULT: "#040505",
          container: "#1e1e1e",
          fixed: "#e5e2e1",
          "fixed-dim": "#c8c6c5",
        },
        secondary: {
          DEFAULT: "#586059",
          container: "#dde5db",
          fixed: "#dde5db",
          "fixed-dim": "#c1c9c0",
        },
        tertiary: {
          DEFAULT: "#000606",
          container: "#122120",
          fixed: "#d5e6e3",
          "fixed-dim": "#b9cac8",
        },
        "on-primary": {
          DEFAULT: "#ffffff",
          container: "#878585",
          fixed: "#1b1b1c",
          "fixed-variant": "#474746",
        },
        "on-secondary": {
          DEFAULT: "#ffffff",
          container: "#5e665f",
          fixed: "#161d18",
          "fixed-variant": "#414942",
        },
        "on-tertiary": {
          DEFAULT: "#ffffff",
          container: "#798987",
          fixed: "#101e1d",
          "fixed-variant": "#3b4a48",
        },
        "on-surface": {
          DEFAULT: "#1a1c18",
          variant: "#444748",
        },
        "on-background": "#1a1c18",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
        outline: {
          DEFAULT: "#747878",
          variant: "#c4c7c7",
        },
        error: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6",
        },
        "inverse-surface": "#2f312d",
        "inverse-primary": "#c8c6c5",
        "inverse-on-surface": "#f1f1ea",
        background: "#fafaf3",
      },
      fontFamily: {
        headline: ["var(--font-newsreader)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0px",
        lg: "0px",
        xl: "0px",
        full: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;
