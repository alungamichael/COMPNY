/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#000000",
          yellow: "#F5C400",
          red: "#D71920",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        heading: ["Montserrat", "Poppins", "sans-serif"],
        body: ["Inter", "Open Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
