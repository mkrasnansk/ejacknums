/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./app/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "bg-basic-gradient-from": "var(--bg-basic-gradient-from)",
        "bg-basic-gradient-to": "var(--bg-basic-gradient-to)",
        "basic-base": "var(--basic-base)",
        "basic-subdued": "var(--basic-subdued)",
        "basic-intense": "var(--basic-intense)",
        "borders-basic-subdued": "var(--borders-basic-subdued)",
        "backgrounds-primary": "var(--backgrounds-primary)",
        "surfaces-brand-base": "var(--surfaces-brand-base)",
        "surfaces-basic-subdued": "var(--surfaces-basic-subdued)",
        "surfaces-basic-intense": "var(--surfaces-basic-intense)",
        "surfaces-brand-subdued-darker": "var(--surfaces-brand-subdued-darker)",

        success: "var(--success)",
        "surfaces-success-subdued": "var(--surfaces-success-subdued)",
        "surfaces-on-success-subdued": "var(--surfaces-on-success-subdued)",
        "borders-success-subdued": "var(--borders-surfaces-success-subdued)",

        critical: "var(--critical)",
        "surfaces-critical-subdued": "var(--surfaces-critical-subdued)",
        "surfaces-on-critical-subdued": "var(--surfaces-on-critical-subdued)",
        "texts-on-surfaces-critical-subdued":
          "var(--texts-on-surfaces-critical-subdued)",

        warning: "var(--warning)",
        "surfaces-warning-subdued": "var(--surfaces-warning-subdued)",
        "surfaces-on-warning-subdued": "var(--surfaces-on-warning-subdued)",
        "borders-warning-subdued": "var(--borders-surfaces-warning-subdued)",
        "surfaces-brand-subdued": "var(--surfaces-brand-subdued)",

        "surfaces-progress-subdued": "var(--surfaces-progress-subdued)",
        "surfaces-on-progress-subdued": "var(--surfaces-on-progress-subdued)",
        "borders-progress-subdued": "var(--borders-surfaces-progress-subdued)",

        "icons-basic-base": "var(--icons-basic-base)",
        "icons-progress-base": "var(--icons-progress-base)",
        "icons-on-progress-subdued-base":
          "var(--icons-on-progress-subdued-base)",
        "icons-on-success-subdued-base": "var(--icons-on-success-subdued-base)",
        "icons-on-brand-subdued": "var(--icons-on-brand-subdued)",
        "icons-on-warning-subdued-base": "var(--icons-on-warning-subdued-base)",
        "icons-on-critical-subdued-base":
          "var(--icons-on-critical-subdued-base)",

        "on-basic-blended": "var(--on-basic-blended)",
        "texts-basic-dim": "var(--texts-basic-dim)",
        "texts-on-basic-white-subdued": "var(--texts-on-basic-white-subdued)",
        "texts-on-basic-intense-base": "var(--texts-on-basic-intense-base)",
        "texts-on-brand-base": "var(--texts-on-brand-base)",
        "texts-basic-intense": "var(--texts-basic-intense)",

        "texts-on-progress-subdued-base":
          "var(--texts-on-progress-subdued-base)",
        "texts-on-warning-subdued-base": "var(--texts-on-warning-subdued-base)",
        "texts-on-success-subdued-base": "var(--texts-on-success-subdued-base)",

        "texts-success-base": "var(--texts-success-base)",
        "texts-critical-base": "var(--texts-critical-base)",
        "texts-on-brand-subdued-base": "var(--texts-on-brand-subdued-base)",
        "texts-on-brand-subdued-dim": "var(--texts-on-brand-subdued-dim)",
        "texts-on-brand-subdued-intense":
          "var(--texts-on-brand-subdued-intense)",
        "texts-basic-base": "var(--texts-basic-base)",
        "texts-basic-subdued": "var(--texts-basic-subdued)",

        brand: "var(--brand)",
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          50: "var(--primary-50)",
          100: "var(--primary-100)",
          200: "var(--primary-200)",
          300: "var(--primary-300)",
          400: "var(--primary-400)",
          500: "var(--primary-500)",
          600: "var(--primary-600)",
          700: "var(--primary-700)",
          800: "var(--primary-800)",
          900: "var(--primary-900)",
          950: "var(--primary-950)",
          foreground: "var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          50: "var(--secondary-50)",
          100: "var(--secondary-100)",
          200: "var(--secondary-200)",
          300: "var(--secondary-300)",
          400: "var(--secondary-400)",
          500: "var(--secondary-500)",
          600: "var(--secondary-600)",
          700: "var(--secondary-700)",
          800: "var(--secondary-800)",
          900: "var(--secondary-900)",
          950: "var(--secondary-950)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
      },
      borderRadius: {
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: "calc(var(--radius) - 4px)",
        esm: "calc(var(--radius) - 6px)",
      },
      backgroundImage: {
        "check-dark": "url(../assets/check.svg)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      fontSize: {
        xxs: "0.5rem",
        xss: "0.625rem",
        sm: ["0.875rem", "1rem"],
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
