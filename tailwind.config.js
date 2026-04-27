/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./templates/**/*.html",  // ← tus HTML de Flask
    "./static/js/**/*.js"     // ← tus JS
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}