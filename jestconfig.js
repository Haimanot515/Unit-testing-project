"jest": {
  "moduleFileExtensions": ["js", "json", "ts"],
  "rootDir": "src",
  "testRegex": ".*\\.spec\\.ts$",
  "transform": {
    "^.+\\.(t|j)s$": "ts-jest"
  },

  "collectCoverageFrom": [
    "modules/projects/**/*.ts",
    "common/guards/roles.guard.ts",
    "modules/auth/strategies/jwt.strategy.ts"
  ],

  "coveragePathIgnorePatterns": [
    "node_modules",
    "main.ts",
    "app.module.ts",
    "auth.service.ts",
    "users.service.ts",
    ".*\\.dto\\.ts",
    ".*\\.entity\\.ts"
  ],

  "coverageDirectory": "../coverage",
  "testEnvironment": "node"
}