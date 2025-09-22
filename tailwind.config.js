/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 10px 30px rgba(15,23,42,.12)",
      },
      backgroundImage: {
        'radial': 'radial-gradient(1200px 600px at 80% -20%, rgba(15,23,42,.08), transparent 60%)',
      }
    },
  },
  plugins: [],
};
