export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {},
  },
  // NOTE: DaisyUI v5 with Tailwind v4 is configured via @plugin in index.css
  // Do NOT add daisyui here — it will conflict with the CSS @plugin declaration
  plugins: [],
}
