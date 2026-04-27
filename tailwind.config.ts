import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        blu: {
          DEFAULT: "#00BDFF",
          deep: "#00A0D8",
          link: "#2D5FEB",
          linkAlt: "#3C82F6",
          teal: "#03D4EB",
          tealBd: "#67F0FF",
          violet: "#868BF4",
          violetBd: "#B8CAFF",
          amber: "#FFBB00",
          amberBd: "#FFE293",
          navy900: "#01356D",
          navy700: "#014890",
          navy600: "#00289F",
          softBg: "#F5F8FF",
          blue100: "#B8CAFF",
          blue050: "#EFF6FF",
        },
        accent: {
          green: "#B5FF8D",
          pink: "#FF2A66",
        },
        alert: {
          DEFAULT: "#C00D0D",
          soft: "#FFB3B3",
          danger: "#FBD2D2",
        },
        ink: {
          DEFAULT: "#000000",
          muted: "#606060",
          muted2: "#484848",
          placeholder: "#A3A3A3",
        },
        surface: {
          input: "#F1F5F9",
          border: "#DADADA",
        },
      },
      fontSize: {
        "display-75": ["75px", { lineHeight: "1" }],
        "h-52": ["52px", { lineHeight: "1" }],
        "h-42": ["42px", { lineHeight: "1" }],
        "h-32": ["32px", { lineHeight: "1" }],
        "sub-24": ["24px", { lineHeight: "1" }],
        "lead-23": ["23px", { lineHeight: "1" }],
        "body-20": ["20px", { lineHeight: "1.3" }],
        "menu-21": ["21px", { lineHeight: "1" }],
        "label-19": ["19px", { lineHeight: "1.1" }],
        "tag-15": ["15px", { lineHeight: "1" }],
        "cap-14": ["14px", { lineHeight: "1" }],
        "micro-12": ["12px", { lineHeight: "1.35" }],
      },
      borderRadius: {
        xs: "9px",
        "bl-sm": "14px",
        "bl-md": "18px",
        "bl-lg": "25px",
        card: "28px",
        pill: "30px",
        stat: "36px",
        hero: "52px",
        alert: "59px",
      },
      boxShadow: {
        card: "0 4px 4px rgba(0,0,0,.25)",
        cardLg: "0 4px 4px 2px rgba(0,0,0,.25)",
        bluGlow: "0 4px 28px rgb(123,242,255)",
      },
      backgroundImage: {
        "navy-band": "linear-gradient(180deg,#01356D 0%,#014890 100%)",
        "mobile-splash":
          "linear-gradient(180deg,#2B2FE9 0%,#029DCA 53%,#181A83 81%,#000 94%)",
      },
    },
  },
  plugins: [],
};
export default config;
