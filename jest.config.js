const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: './' });

module.exports = createJestConfig({
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/../../$1'
  },
  clearMocks: true,
  rootDir: './tests/unit',
  testEnvironment: 'jsdom',
  testMatch: ['**/*.@(spec|test).@(js|jsx|ts|tsx)']
});
