import tseslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import { defineConfig } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier";
import pluginImport from "eslint-plugin-import";
import pluginJsxA11y from "eslint-plugin-jsx-a11y";
import prettier from "eslint-plugin-prettier";
import pluginReact from "eslint-plugin-react";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import pluginAbsoluteImports from "eslint-plugin-absolute-imports";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig([
  {
    ignores: [".next/**", "node_modules/**", "dist/**", "build/**", "*.d.ts"],
  },
  {
    files: ["**/*.{js,ts,jsx,tsx}"],
    languageOptions: {
      globals: globals.browser,
      parser: tsParser,
      parserOptions: { ecmaVersion: "latest", sourceType: "module", project: "./tsconfig.json", tsconfigRootDir: __dirname },
    },
  },
  {
    files: ["**/*.{js,ts,jsx,tsx}"],
    plugins: {
      prettier: prettier,
      "simple-import-sort": simpleImportSort,
      import: pluginImport,
      react: pluginReact,
      "jsx-a11y": pluginJsxA11y,
      "@typescript-eslint": tseslint,
      "absolute-imports": pluginAbsoluteImports, 
    },
    settings: {
      react: {
        version: "detect",
      },
      "import/resolver": {
        typescript: {
          project: "./tsconfig.json",
        },
      },
    },
    rules: {
      "prettier/prettier": "error",
      "import/no-unresolved": "error",
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
      "react/jsx-key": "error",
      "jsx-a11y/alt-text": "error",
      "no-multiple-empty-lines": ["error", { max: 1, maxEOF: 0 }],
      semi: ["error", "always"],
      "no-extra-semi": "error",
      "no-unexpected-multiline": "error",
      indent: ["error", "tab"],
      'absolute-imports/only-absolute-imports': 'error',
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: 'if' },
        { blankLine: 'always', prev: 'if', next: '*' },
        { blankLine: 'always', prev: '*', next: 'return' },
        { blankLine: 'always', prev: 'return', next: '*' },
        { blankLine: 'always', prev: '*', next: 'block-like' },
        { blankLine: 'always', prev: 'block-like', next: '*' },
      ],
    },
  },
  eslintConfigPrettier,
]);
