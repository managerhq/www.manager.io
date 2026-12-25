import typography from "@tailwindcss/typography";

export default {
  // The built pages contain every class in use.
  content: ["./_site/**/*.html", "./public/js/**/*.js"],
  darkMode: "class",
  plugins: [typography],
};
