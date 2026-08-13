import type { Config } from "tailwindcss";
import daisyUI from "daisyui";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./contexts/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./utils/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    // Brand colors
    { pattern: /^(bg|text|border)-brand-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^dark:(bg|text|border)-brand-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    // Success colors
    { pattern: /^(bg|text|border)-success-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^dark:(bg|text|border)-success-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    // Warning colors
    { pattern: /^(bg|text|border)-warning-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^dark:(bg|text|border)-warning-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    // Error colors
    { pattern: /^(bg|text|border)-error-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^dark:(bg|text|border)-error-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    // Blue colors
    { pattern: /^(bg|text|border)-blue-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^dark:(bg|text|border)-blue-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    // Gray colors
    { pattern: /^(bg|text|border)-gray-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^dark:(bg|text|border)-gray-(25|50|100|200|300|400|500|600|700|800|900|950)$/ },
  ],
  darkMode: ["class", ".dark-mode"], // Uses 'dark' class on html element
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          default: "#CF07AA",
          grayBorder: "#D0D5DD",
          grayText: "#98A2B3",
        },
        icon: {
          error: "#D92D20",
        },
        surface: {
          primary: "#FFFFFF",
          "primary-dark": "#0C111D",
          "secondary-subtle": "#F9FAFB",
          disabled: "#F9FAFB",
        },
        color: {
          primary: "#000000",
          secondary: "#475467",
        },
        text: {
          secondary: "#475467",
        },
        border: {
          primary: "#D0D5DD",
        },
        secondary: {
          border: "#EAECFO,",
        },
        brand: {
          25: "#FFFAFE",
          50: "#FFF5FD",
          100: "#FEEBFB",
          200: "#FED8F6",
          300: "#FDBAF0",
          400: "#FB8EE7",
          500: "#FA6BDF",
          600: "#F835D3",
          700: "#F712CC",
          800: "#CF07AA",
          900: "#A80689",
          950: "#74045F",
        },
        // Success colors (green)
        success: {
          25: "#F6FEF9",
          50: "#ECFDF3",
          100: "#D1FADF",
          200: "#A6F4C5",
          300: "#6CE9A6",
          400: "#32D583",
          500: "#12B76A",
          600: "#039855",
          700: "#027A48",
          800: "#05603A",
          900: "#054F31",
          950: "#053321",
        },
        // Warning colors (orange/yellow)
        warning: {
          25: "#FFFCF5",
          50: "#FFFAEB",
          100: "#FEF0C7",
          200: "#FEDF89",
          300: "#FEC84B",
          400: "#FDB022",
          500: "#F79009",
          600: "#DC6803",
          700: "#B54708",
          800: "#93370D",
          900: "#7A2E0E",
          950: "#4E1D09",
        },
        // Error colors (red)
        error: {
          25: "#FFFBFA",
          50: "#FEF3F2",
          100: "#FEE4E2",
          200: "#FECDCA",
          300: "#FDA29B",
          400: "#F97066",
          500: "#F04438",
          600: "#D92D20",
          700: "#B42318",
          800: "#912018",
          900: "#7A271A",
          950: "#55160C",
        },
        // Blue colors
        blue: {
          25: "#F5FAFF",
          50: "#EFF8FF",
          100: "#D1E9FF",
          200: "#B2DDFF",
          300: "#84CAFF",
          400: "#53B1FD",
          500: "#2E90FA",
          600: "#1570EF",
          700: "#175CD3",
          800: "#1849A9",
          900: "#194185",
          950: "#102A56",
          1000:"#6172F3"
        },
        // Standard gray colors (light mode)
        gray: {
          25: "#FCFCFD",
          50: "#F9FAFB",
          100: "#F2F4F7",
          200: "#E4E7EC",
          300: "#D0D5DD",
          400: "#98A2B3",
          500: "#667085",
          600: "#475467",
          700: "#344054",
          800: "#1D2939",
          900: "#101828",
          950: "#0C111D",
        },
        // Dark mode gray colors
        grayDarkMode: {
          25: "#FAFAFA",
          50: "#F5F5F6",
          100: "#F0F1F1",
          200: "#ECECED",
          300: "#CECFD2",
          400: "#94969C",
          500: "#85888E",
          600: "#61646C",
          700: "#333741",
          800: "#1F242F",
          900: "#161B26",
          950: "#0C111D",
        },
        soft: {
          info: "bg-blue-100 text-blue-600 border-blue-300 hover:bg-blue-200",
          success: "bg-green-100 text-green-600 border-green-300 hover:bg-green-200",
          error: "bg-red-100 text-red-600 border-red-300 hover:bg-red-200",
          warning: "bg-yellow-100 text-yellow-600 border-yellow-300 hover:bg-yellow-200",
          default: "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200",
          primary: "bg-brand-200 text-brand-700 border-brand-300 hover:bg-brand-200",
        },
      },
      boxShadow: {
        customPurple: "0px 0px 0px 4px rgba(168, 6, 137, 0.12)",
        customGray: "0px 0px 0px 4px #ECECED",
      },
      strokeDashOffset: {
        "1": "75px",
        "2": "50px",
        "3": "25px",
        "4": "0px",
      },
    },
  },
  plugins: [daisyUI],
} satisfies Config;
