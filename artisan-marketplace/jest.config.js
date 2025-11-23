export default {
    testEnvironment: 'node',
    transform: {},
    moduleNameMapper: {
      '^(\\.{1,2}/.*)\\.js$': '$1',
    },
    testMatch: ['**/server/**/*.test.js'],
    testPathIgnorePatterns: ['/node_modules/', '/dist/'],
    collectCoverageFrom: [
      'server/**/*.js',
      '!server/**/*.test.js',
      '!server/scripts/**',
      '!server/index.js',
    ],
    coverageThreshold: {
      global: {
        branches: 70,
        functions: 70,
        lines: 70,
        statements: 70,
      },
    },
    setupFilesAfterEnv: ['<rootDir>/server/__tests__/setup.js'],
    clearMocks: true,
    resetMocks: true,
    restoreMocks: true,
    verbose: true,
  };