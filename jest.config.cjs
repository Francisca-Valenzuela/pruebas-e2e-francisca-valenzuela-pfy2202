module.exports = {
  testEnvironment: "jest-fixed-jsdom",
  testEnvironmentOptions: { customExportConditions: [""] },
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  extensionsToTreatAsEsm: [".jsx"],
  moduleNameMapper: { "\\.(css|svg|png)$": "identity-obj-proxy" },
  // Las pruebas E2E (Cypress) se ejecutan aparte, no con Jest
  testPathIgnorePatterns: ["/node_modules/", "/cypress/"],
  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/setupTests.js",
    "!src/mocks/browser.js",
    "!src/**/*.test.{js,jsx}",
  ],
  coverageReporters: ["text", "lcov", "html"],
  // La instrucción exige mínimo 60%; la pauta premia 90% (nivel Completamente Logrado)
  coverageThreshold: { global: { statements: 90, functions: 90, lines: 90 } },
};