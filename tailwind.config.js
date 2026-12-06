/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)", surface: "var(--surface)", field: "var(--field)",
        bubble: "var(--bubble)", line: "var(--line)", lineStrong: "var(--line-strong)",
        text: "var(--text)", soft: "var(--soft)", muted: "var(--muted)",
        faint: "var(--faint)", btn: "var(--btn)", btnText: "var(--btn-text)",
      },
      fontFamily: {
        sans: ['"Space Grotesk"', '"Helvetica Neue"', "Arial", "sans-serif"],
        mono: ['"JetBrains Mono"', "Menlo", "monospace"],
        em: ['"Instrument Sans"', "sans-serif"],
      },
      maxWidth: { shell: "1040px", content: "760px" },
    },
  },
  plugins: [],
}
