/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#07131f",
        panel: "#0d1b2a",
        line: "rgba(255, 255, 255, 0.08)",
        secure: "#2dd4bf",
        insecure: "#fb7185",
        cyber: "#7bf1a8"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(5, 16, 29, 0.35)"
      },
      fontFamily: {
        display: ["Avenir Next", "Trebuchet MS", "Segoe UI", "sans-serif"],
        body: ["Segoe UI", "Trebuchet MS", "sans-serif"]
      }
    }
  },
  plugins: []
};
