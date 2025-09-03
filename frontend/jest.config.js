/*
  Jest Configuration for Helios Frontend
  Purpose: Setup Jest and React Testing Library for frontend unit tests.
*/

module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: {
    "\.(css|less|scss|sass)$": "identity-obj-proxy"
  }
};
