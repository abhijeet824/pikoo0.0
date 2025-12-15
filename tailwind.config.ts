import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontSize: {
        "dynamic-h1": "clamp(1.875rem, 5vw, 3.75rem)",
      },
      blur: {
        xs: "2px",
      },
    },
    keyframes: {
      'square-animation': {
        '0%, 10.5%': { top: '0px', left: '0px' },
        '12.5%, 23%': { top: '0px', left: '32px' },
        '25%, 35.5%': { top: '0px', left: '64px' },
        '37.5%, 48%': { top: '32px', left: '64px' },
        '50%, 60.5%': { top: '32px', left: '32px' },
        '62.5%, 73%': { top: '64px', left: '32px' },
        '75%, 85.5%': { top: '64px', left: '0px' },
        '87.5%, 98%': { top: '32px', left: '0px' },
        '100%': { top: '0px', left: '0px' },
      },
    },

  },

  plugins: [require("@tailwindcss/typography")],
};
export default config;
