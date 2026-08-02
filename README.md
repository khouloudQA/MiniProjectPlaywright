# Mini Project Playwright

This repository contains a small Playwright test project demonstrating both UI automation and API testing. It includes example tests for web interactions and a dedicated API test suite using Playwright's request API.

## 🚀 Project Overview

This project was created to practice and showcase:

- End-to-end browser testing with Playwright
- UI automation on demo applications
- API testing with GET, POST, PUT, and DELETE requests
- Cross-browser execution with Chromium, Firefox, and WebKit

## 📁 Project Structure

```text
.
├── tests/                      # UI automation test files
├── playwright-Api-Testing/     # API test suite
├── playwright.config.ts        # Playwright configuration
├── package.json                # Scripts and dependencies
├── test-results/               # Test artifacts generated locally
├── playwright-report/          # HTML test report output
└── tsconfig.json               # TypeScript configuration
```

## 🛠️ Prerequisites

Make sure you have the following installed:

- Node.js (recommended: latest LTS)
- npm

## ⚙️ Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/khouloudQA/MiniProjectPlaywright.git
cd MiniProjectPlaywright
npm install
```

This will also install the required Playwright browsers.

## ▶️ Running Tests

Run the full UI test suite:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/test-1.spec.ts
```

Run tests on a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## 🧪 Available Scripts

The project includes these npm scripts:

```bash
npm run test-webkit
npm run test-all-browsers
npm run install-browsers
```

## 📊 Test Reports

After running tests, you can open the HTML report:

```bash
npx playwright show-report
```

## 🔍 What’s Included

### UI Tests

Examples of browser automation on demo apps such as:

- TodoMVC
- Playwright official website

### API Tests

API coverage includes:

- GET request
- POST request
- PUT request
- DELETE request

## ✅ Notes

- The configuration is set up for Chromium by default in the main browser settings.
- Test traces and screenshots are retained for failures.
- HTML reporting is enabled for easier result review.

## 🤝 Contribution

Feel free to improve the tests or add new scenarios.

## 📌 Author

Khouloud QA
