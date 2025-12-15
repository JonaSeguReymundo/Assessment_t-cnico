# Altempo E2E Tests

This project contains the End-to-End tests for the Altempo platform, implemented using Playwright.

## Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```

2. **Navigate to the project directory:**
   ```bash
   cd altempo-e2e-tests
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the tests

To run the tests, use the following command:

```bash
npx playwright test
```

This will run the tests in headless mode. To run the tests in headed mode, use:

```bash
npx playwright test --headed
```

## Viewing the test report

After running the tests, you can view a detailed HTML report using the following command:

```bash
npx playwright show-report
```
