# SweetCandy – Playwright Test Automation

A browser automation project built with **Playwright Test** and **JavaScript** to practise end-to-end testing of the [Sweet Shop demo application](https://sweetshop.vivrichards.co.uk/).

The project uses the **Page Object Model (POM)** to keep page locators and actions separate from test scenarios. It currently includes a positive login test that verifies a user can sign in and see their account details.

## Tech Stack

- JavaScript (Node.js)
- [Playwright Test](https://playwright.dev/)
- Page Object Model (POM)
- GitHub Actions for continuous integration
- Chromium, Firefox and WebKit browser projects

## Project Structure

```text
sweetcandy/
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions workflow
├── tests/
│   ├── pages/
│   │   ├── DashboardPage.js     # Account/dashboard page objects
│   │   ├── HomePage.js          # Home page and login navigation
│   │   └── LoginPage.js         # Login and logout actions
│   └── loginpage.spec.js        # Login end-to-end tests
├── .gitignore
├── package-lock.json
├── package.json
└── playwright.config.js         # Playwright test configuration
```

## Getting Started

### Prerequisites

- Node.js (the current LTS release is recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/mzwili/sweetcandy.git
cd sweetcandy
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Install Playwright browsers

Install the browser binaries and their required system dependencies:

```bash
npx playwright install --with-deps
```

On Linux, you may need to run the command with the permissions required to install system packages.

## Running the Tests

Run the complete test suite:

```bash
npx playwright test
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run a specific test file:

```bash
npx playwright test tests/loginpage.spec.js
```

Run tests with a visible browser:

```bash
npx playwright test --headed
```

Run tests in interactive UI mode:

```bash
npx playwright test --ui
```

## Test Coverage

### Login – positive scenario

The current automated test covers the following flow:

1. Navigate to the Sweet Shop demo website.
2. Open the login page.
3. Enter the demo user's valid email address and password.
4. Submit the login form.
5. Verify that the account dashboard displays the **Your Account** heading.
6. Verify that the signed-in user's email address is displayed.

The test uses the demo credentials currently configured in the test:

- Email: `oneorder@sweetshop.local`
- Password: `qwerty`

These are credentials for the public demo application, not production credentials. The test depends on the demo site's availability and its test account remaining valid.

## Page Object Model

The page classes are located in `tests/pages/`:

- **HomePage** – opens the Sweet Shop home page and navigates to the login page.
- **LoginPage** – provides login and logout interactions.
- **DashboardPage** – exposes dashboard elements used by the test assertions.

The test specification uses these page objects to make the test easier to read and maintain.

## Playwright Configuration

The configuration in `playwright.config.js` includes:

- Test directory: `./tests`
- Parallel execution enabled locally
- HTML reporter
- Headless browser execution by default
- Chromium, Firefox and WebKit projects
- Trace collection on the first retry
- Two retries and one worker when running in CI

The configured base URL is:

`https://sweetshop.vivrichards.co.uk/`

## Continuous Integration

GitHub Actions runs the Playwright suite automatically when code is pushed to, or a pull request targets, the `main` or `master` branch.

Workflow: `.github/workflows/playwright.yml`

The workflow:

1. Checks out the repository.
2. Sets up Node.js LTS.
3. Installs dependencies using `npm ci`.
4. Installs Playwright browsers and system dependencies.
5. Runs the Playwright tests.
6. Uploads the HTML Playwright report as an artifact, retained for 30 days.

You can view workflow executions in the repository's [Actions tab](https://github.com/mzwili/sweetcandy/actions).

## Viewing the HTML Report

After a test run, open the generated report with:

```bash
npx playwright show-report
```

## Potential Next Steps

Possible improvements as the test suite grows:

- Add negative login scenarios, such as invalid email and password combinations.
- Add logout and session-validation tests.
- Add registration and other customer journey tests.
- Add reusable test data and environment-based configuration.
- Add screenshots and video capture for failed tests where useful.

## Author

**Mzwili Mthiyane**

- GitHub: [@mzwili](https://github.com/mzwili)
- LinkedIn: [Mzwili Mthiyane](https://www.linkedin.com/in/mzwi-linked/)

---

This project is intended for learning and demonstrating browser-based end-to-end testing with Playwright.
