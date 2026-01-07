import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error", // Prettier errors show as lint errors
      "@typescript-eslint/explicit-function-return-type": "warn", // Force return types
      "@typescript-eslint/no-explicit-any": "error", // BAN the 'any' type
      "no-console": ["warn", { allow: ["warn", "error"] }] // Warn on console.log
    },
  },
  prettierConfig, 
];
