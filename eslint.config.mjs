export default [
  {
    ignores: [
      "docs/**",
      "target/**",
      "node_modules/**",
      ".git/**",
      "**/*.min.js",
    ],
  },
  {
    files: ["src/main/resources/static/js/**/*.js", "eslint.config.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        fetch: "readonly",
        alert: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        URL: "readonly",
        Blob: "readonly",
      },
    },
    rules: {
      "no-const-assign": "error",
      "no-debugger": "error",
      "no-dupe-args": "error",
      "no-dupe-keys": "error",
      "no-duplicate-case": "error",
      "no-empty": ["error", { allowEmptyCatch: true }],
      "no-extra-semi": "error",
      "no-func-assign": "error",
      "no-irregular-whitespace": "error",
      "no-redeclare": "error",
      "no-undef": "error",
      "no-unreachable": "error",
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "no-var": "error",
      "prefer-const": "warn",
      "use-isnan": "error",
      "valid-typeof": "error",
      eqeqeq: ["warn", "smart"],
    },
  },
  {
    files: ["src/main/resources/static/js/app.js"],
    languageOptions: {
      globals: {
        FractalEngine: "readonly",
      },
    },
  },
  {
    files: ["src/main/resources/static/js/fractal-engine.js"],
    rules: {
      "no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^FractalEngine$" },
      ],
    },
  },
  {
    files: ["eslint.config.mjs"],
    languageOptions: {
      sourceType: "module",
    },
  },
];
