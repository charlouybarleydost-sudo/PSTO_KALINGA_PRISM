/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  // Set the test environment to jsdom for browser-like testing
  testEnvironment: 'jsdom',

  // Tell Jest where your test files are located
  testMatch: ['<rootDir>/unit-test/**/*.{test,spec}.{ts,tsx}'],

  // An array of glob patterns that Jest should ignore
  testPathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
  ],
  
  // Use this to explicitly tell Jest what transformer to use for each file type
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },

  // Setup files to run before each test suite
  setupFilesAfterEnv: ['<rootDir>/jest-setup.ts'],
};