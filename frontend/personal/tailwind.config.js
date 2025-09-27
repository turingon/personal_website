/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  safelist: [
    { pattern: /text-(cyan|blue|pink|indigo)-400/ },
    { pattern: /border-(cyan|blue|pink|indigo)-(400|500)\/?\d*/ },
    { pattern: /from-(cyan|blue|pink|indigo)-\d+\/?\d*/ },
    { pattern: /to-(cyan|blue|pink|indigo)-\d+\/?\d*/ },
  ],
  plugins: [],
};
