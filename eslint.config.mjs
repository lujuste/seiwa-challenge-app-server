import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import importPlugin from "eslint-plugin-import";
import eslintCommentsPlugin from "eslint-plugin-eslint-comments";
import prettierConfig from "eslint-config-prettier";
import path from "path";
import { fileURLToPath } from "url";
import globals from "globals";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default [
  js.configs.recommended,

  {
    ignores: [
      "dist/**",
      "build/**",
      "node_modules/**",
      "coverage/**",
      "*.config.*",
      ".env*",
    ],
  },

  // TypeScript (src)
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      parser: tsParser,
      globals: {
        ...globals.node,
        ...globals.es2021,
      },
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: __dirname,
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      import: importPlugin,
      "eslint-comments": eslintCommentsPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      ...prettierConfig.rules,

      "@typescript-eslint/no-unused-vars": [
        "error", // ou "warn"
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_", // 👈 ADICIONE ISSO AQUI
        },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "separate-type-imports",
          fixStyle: "separate-type-imports",
        },
      ],
      "@typescript-eslint/no-explicit-any": "error",

      "prefer-const": "error",
      "no-var": "error",
      eqeqeq: ["error", "always"],

      "import/order": [
        "error",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling"],
          "newlines-between": "always",
        },
      ],

      "eslint-comments/no-unused-disable": "error",
    },
  },
];
