# Playwright POM TypeScript Automation Framework

This project is a Playwright automation framework implemented using TypeScript, following the Page Object Model (POM) design pattern. It is designed to facilitate the testing of web applications with a structured and maintainable approach.

## Project Structure

```
playwright-pom-ts
├── src
│   ├── pages
│   │   ├── BasePage.ts        # Base class for common page functionalities
│   │   ├── LoginPage.ts       # Page object for the login page
│   │   └── HomePage.ts        # Page object for the home page
│   ├── tests
│   │   ├── example.spec.ts     # Example test cases
│   │   └── auth.spec.ts        # Authentication test cases
│   ├── fixtures
│   │   └── testFixtures.ts      # Test fixtures for setup
│   ├── utils
│   │   └── helpers.ts           # Utility functions
│   └── types
│       └── global.d.ts          # Global type definitions
├── test-data
│   └── users.json               # Test data for user credentials
├── playwright.config.ts          # Playwright configuration file
├── package.json                  # NPM configuration file
├── tsconfig.json                 # TypeScript configuration file
├── .eslintrc.json                # ESLint configuration file
├── .prettierrc                   # Prettier configuration file
├── .gitignore                    # Git ignore file
└── README.md                     # Project documentation
```

## Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd playwright-pom-ts
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Tests**
   You can run the tests using the Playwright test runner:
   ```bash
   npx playwright test
   ```

4. **Generate Allure Reports**
   To generate Allure reports, ensure you have Allure installed and configured. After running the tests, you can generate the report with:
   ```bash
   allure generate --clean
   allure open
   ```

## Usage Guidelines

- The framework uses the Page Object Model to separate test logic from page interactions, making tests easier to read and maintain.
- Test data is stored in JSON files for easy management and scalability.
- Allure is integrated for reporting, providing detailed insights into test execution.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.