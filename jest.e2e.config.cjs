module.exports = {
  preset: "ts-jest",
  testTimeout: 30000, // Longer timeout for E2E tests
  testRegex: "e2e/.*.e2e.test.ts$", // Look for E2E tests in e2e folder
  moduleFileExtensions: ["js", "json", "jsx", "node", "ts", "tsx"],
  testEnvironment: "node",
  collectCoverage: false,
  // Important: Don't transform the dist files
  transformIgnorePatterns: ["node_modules/(?!@devmehq/email-validator-js)", "<rootDir>/dist/"],
  moduleNameMapper: {
    // Map imports to the built dist files
    "^@devmehq/email-validator-js$": "<rootDir>/dist/index.js",
  },
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: "tsconfig.test.json",
      },
    ],
  },
  // Clear module cache between tests for clean state
  clearMocks: true,
  resetModules: true,
};
