import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
  },
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },

    // 📦 Ambiente: Node.js
    linterOptions: {
      reportUnusedDisableDirectives: true,
    },
    env: {
      node: true,
      es2021: true,
    },

    rules: {
      // ⚙️ Suas regras de estilo e boas práticas
      semi: ["error", "always"],
      quotes: ["error", "double"],
      "no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "off",
      indent: ["error", 2],
      "space-before-function-paren": ["error", "never"],
    },
  },
]);
