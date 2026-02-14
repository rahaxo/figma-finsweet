/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.html"],
  theme: {
    extend: {},
    screens:{
      "xs":"0px",
      "sm":"576px",
      "md":"768px",
      "lg":"992px",
      "xl":"1200px",
      "xxl":"1400px"
    },
  },
  plugins: [],
}

