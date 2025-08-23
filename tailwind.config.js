/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
  user: ['Turret Road','sans-serif'],  // User font
  bot: ['Orbitron', 'sans-serif'],   // Bot font
},
    },
  },
  plugins: [],
}
