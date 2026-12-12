# Demoblaze – Playwright Automation Testing


## Project Overview

This is an ongoing end-to-end web automation testing project for [Demoblaze](https://www.demoblaze.com/), a demo e-commerce application. The project uses Playwright with JavaScript and follows the Page Object Model (POM) design pattern to build reusable, maintainable, and scalable automated tests.

The current focus is user registration and login functionality, including positive and negative test scenarios, JavaScript alert handling, and UI assertions. Additional e-commerce workflows will be automated as the project progresses.

## Objectives

- Automate functional and end-to-end test scenarios.
- Separate page locators, reusable actions, test logic, and test data using POM.
- Implement positive and negative test cases using JSON test data.
- Validate UI behavior, authentication state, and application messages.
- Build a framework that can be extended to cover complete shopping workflows.

## Technologies and Tools

| Technology | Purpose |
| --- | --- |
| Playwright Test | Browser automation, assertions, and test execution |
| JavaScript | Test scripting and reusable page methods |
| Node.js and npm | Runtime and dependency management |
| Page Object Model | Framework design and separation of concerns |
| JSON | External test data and expected messages |
| VS Code | Development environment |
| Git and GitHub | Version control and project portfolio |
| Allure | Optional test reporting, when configured |

## Project Structure

The following is an illustrative structure based on the current signup and login modules. Folder and file names may evolve as development continues.

```text
demoblazeproject/
├── Pages/
│   ├── signup.js
│   └── loginpage.js
├── tests/
│   ├── blazeproject_signup.spec.js
│   └── blazeproject_login.spec.js
├── TestData/
│   ├── signupdata.json
│   └── logindata.json
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

- `Pages/` — page objects, locators, reusable actions, and assertions.
- `tests/` — test scenarios and expected business behavior.
- `TestData/` — JSON input data and expected messages (example folder name).
- `playwright.config.js` — browser, execution, and reporting configuration.

## Test Coverage and Development Status

The following table documents current development scope and planned scenarios. Status indicates implementation progress, not verified passing test results.

| Module | Test scenario | Expected result | Status |
| --- | --- | --- | --- |
| Signup | Register with a unique username | `Sign up successful.` | In development |
| Signup | Register with an existing username | `This user already exist.` | In development |
| Signup | Enter credentials and close signup modal | Signup modal is hidden | In development |
| Signup | Empty username or password | Validation alert is displayed | Planned |
| Login | Login with valid credentials | Correct welcome message and Log out link appear | In development |
| Login | Invalid username and valid password | `User does not exist.`; user remains logged out | In development |
| Login | Valid username and invalid password | `Wrong password.`; user remains logged out | Planned |
| Login | Empty username or password | Validation alert is displayed | Planned |
| Login | Close login modal | Login modal is hidden | Planned |
| Logout | Log out after successful login | Login link appears; welcome message is hidden | Planned |
| Products | Browse categories and view product details | Correct products and details are displayed | Planned |
| Cart | Add and remove products | Cart contents update correctly | Planned |
| Checkout | Place an order | Order confirmation is displayed | Planned |

## Framework Design and Key Concepts

The framework uses page objects to encapsulate locators, browser actions, and reusable assertions. Spec files focus on test scenarios, while JSON files provide input values and expected messages.

### Dynamic test data

Unique signup usernames can be generated using a timestamp to reduce collisions during repeated execution:

```javascript
const username = data.username + Date.now()
```

Duplicate-registration tests should deliberately reuse a registered username. Login tests require a valid registered test account, and tests should avoid relying on execution order.

### JavaScript alert handling

`Promise.all()` allows the test to start waiting for an alert before triggering the action that produces it. The alert is accepted and the actual message is compared with the expected message.

```javascript
await Promise.all([
    obj.alertmessage(data.invalidusermessage),
    obj.logindata(username, password)
])

await obj.closepopup()
await obj.invalidloginassertion()
```

Example reusable page method:

```javascript
async alertmessage(expectedmessage) {
    const dialog = await this.page.waitForEvent('dialog')
    const actualmessage = dialog.message()
    await dialog.accept()
    expect(actualmessage).toBe(expectedmessage)
}
```

### Login assertions

Successful authentication is verified using the username-specific welcome message and the visibility of navigation elements, rather than relying on a URL change.

```javascript
await expect(this.welcomemessage).toHaveText(`Welcome ${usernamevalue}`)
await expect(this.logout).toBeVisible()
await expect(this.login).toBeHidden()
```

Negative login scenarios verify both the expected error message and that the user remains logged out.

The framework favors stable, scoped locators and Playwright's auto-retrying assertions over hard-coded delays and dynamically generated HTML attributes.

## Getting Started

### Prerequisites

- Node.js (a version supported by the project's Playwright dependency)
- npm
- Git, if cloning the repository

### Installation

Open the repository folder in a terminal and install dependencies:

```bash
npm install
npx playwright install
```

Ensure the test-data files contain appropriate dummy credentials. The valid login account must already exist on Demoblaze. Do not commit personal passwords, secrets, or production credentials.

### Running Tests

Run all tests:

```bash
npx playwright test
```

Run the signup module:

```bash
npx playwright test tests/blazeproject_signup.spec.js
```

Run the login module (adjust the filename if necessary):

```bash
npx playwright test tests/blazeproject_login.spec.js
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests in interactive UI mode:

```bash
npx playwright test --ui
```

Debug a test:

```bash
npx playwright test --debug
```

## Test Reporting

If the Playwright HTML reporter is configured, open the generated report using:

```bash
npx playwright show-report
```

If the Allure reporter and CLI have been installed and configured, generate and open the report using:

```bash
npx allure generate ./allure-results --clean
npx allure open ./allure-report
```

Screenshots, videos, and traces can be captured through Playwright configuration to support failure analysis. Report screenshots and execution evidence will be added as the project develops.

## Roadmap

- [ ] Complete signup positive and negative test coverage.
- [ ] Complete login validation and negative test coverage.
- [ ] Automate logout functionality.
- [ ] Automate product browsing and category filtering.
- [ ] Automate add-to-cart, remove-from-cart, and cart validation.
- [ ] Automate checkout and order confirmation.
- [ ] Expand reusable test utilities and improve test-data management.
- [ ] Configure or refine HTML and Allure reporting and failure artifacts.
- [ ] Add continuous integration with GitHub Actions.
- [ ] Expand cross-browser coverage and document test execution results.

## Project Status

**In progress.** This repository is actively being developed as a practical QA automation portfolio project. New scenarios, framework improvements, and test execution evidence will be added incrementally. Since Demoblaze is a shared public demo application, test data and availability may vary.

## Author

**Stephy Rose Simon**  
QA Automation | Playwright | JavaScript | Embedded Software Background

GitHub: [stephyrosesimon-rgb](https://github.com/stephyrosesimon-rgb)
