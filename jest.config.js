module.exports = {
  testEnvironment: 'allure-jest/node',
  testEnvironmentOptions: { resultsDir: 'reports/allure-results' },
  transform: { '^.+\\.tsx?$': 'ts-jest' },
  testMatch: ['**/specs/**/*.spec.ts']
}