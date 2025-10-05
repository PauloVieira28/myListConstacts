module.exports = {
  env: { browser: true, es2021: true },
  parser: "@typescript-eslint/parser",
  parserOptions: { ecmaVersion: "latest", sourceType: "module", ecmaFeatures: { jsx: true } },
  plugins: ["@typescript-eslint", "react", "prettier"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:prettier/recommended"
  ],
  rules: {
    semi: ["error", "never"],            // remove todos os ;
    quotes: ["error", "double"],
    indent: ["error", 2],
    "spaced-comment": ["error", "always"],
    "no-trailing-spaces": "error",
    "react/prop-types": "off",
    "react/react-in-jsx-scope": "off",
    "prettier/prettier": ["error", { semi: false }]
  },
  settings: { react: { version: "detect" } }
}
