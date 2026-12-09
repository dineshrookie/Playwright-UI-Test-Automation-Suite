# Playwright UI Test Automation Suite

A JavaScript end-to-end automation framework for public demo applications. It exercises SauceDemo shopping workflows, common browser interactions on The Internet, and task management on Playwright TodoMVC using Playwright Test.

## Objectives

- Demonstrate maintainable UI automation with Page Object Model (POM) for SauceDemo.
- Cover user workflows and browser interactions with independent tests.
- Run the same suite on Chromium, Firefox, and WebKit.
- Produce HTML reports and failure artifacts locally and in GitHub Actions.

## Technology

JavaScript (CommonJS), Node.js 22+, Playwright Test, Chromium, Firefox, WebKit, GitHub Actions, and Git.

## Architecture

```text
.
├── .github/workflows/playwright.yml
├── fixtures/sample-upload.txt
├── pages/                    # SauceDemo page objects
├── tests/
│   ├── data/                 # Reusable demo test data
│   ├── helpers/              # Shared SauceDemo setup
│   ├── saucedemo/            # Login, cart, checkout
│   ├── the-internet/         # Forms, dropdown, alerts, upload
│   └── todomvc/              # Todo workflows
├── playwright.config.js
├── package.json
└── README.md
```

SauceDemo locators and interactions live in page objects. The Internet and TodoMVC tests use Playwright's role, label, placeholder, and locator APIs directly where a separate page object would add little value. Each test receives an isolated browser context from Playwright Test.

## Test websites and scenarios

| Application | Coverage |
|---|---|
| [SauceDemo](https://www.saucedemo.com/) | Login page, valid and invalid login, logout, product listing, single/multiple cart items, removal, checkout validation, overview totals, order completion |
| [The Internet](https://the-internet.herokuapp.com/) | Login form success/failure, dropdown selection, JavaScript alert/confirm/prompt, file upload |
| [Playwright TodoMVC](https://demo.playwright.dev/todomvc/) | Add one/multiple tasks, complete/filter tasks, edit, delete, clear completed, remaining count |

SauceDemo uses its published public demo account (`standard_user` / `secret_sauce`). These credentials are test data for the public demo, not secrets. All interactions stay on the public demo sites.

## Browser compatibility

The Playwright projects target bundled Chromium, Firefox, and WebKit. The commands below run one browser or all configured projects. A browser must be installed for the Playwright version in the lockfile.

## Setup

Requirements: Node.js 22 or newer and npm. Install dependencies and the three Playwright browsers from the repository root:

```bash
npm ci
npx playwright install chromium firefox webkit
```

On Linux CI or a fresh Linux host, install the browser system dependencies too:

```bash
npx playwright install --with-deps
```

## Run tests

```bash
npm test                 # all tests on Chromium, Firefox, and WebKit
npm run test:headed      # all projects with visible browser windows
npm run test:ui          # Playwright UI mode
npm run test:chromium    # Chromium only
npm run test:firefox     # Firefox only
npm run test:webkit      # WebKit only
```

To target a specific test file, append its path to `npx playwright test`, for example `npx playwright test tests/saucedemo/login.spec.js --project=chromium`.

## Reports and failure artifacts

The configured reporters print a test list in the terminal and write the built-in HTML report to `playwright-report/`. Open it with:

```bash
npm run report
```

Screenshots and videos are retained on failure under `test-results/`; traces are collected on the first retry. These generated directories are excluded from Git. To inspect a trace, use `npx playwright show-trace <trace.zip>`.

## GitHub Actions

`.github/workflows/playwright.yml` runs the suite on pushes and pull requests targeting `main`. It installs Node.js dependencies and all browser dependencies, runs the complete cross-browser suite, then uploads the HTML report and test results even when tests fail.

## Execution record

The final full run, including the code-review updates, completed on all three configured browser projects. Each project executed the same 26 independent cases.

| Browser | Executed | Passed | Failed | Skipped |
|---|---:|---:|---:|---:|
| Chromium | 26 | 26 | 0 | 0 |
| Firefox | 26 | 26 | 0 | 0 |
| WebKit | 26 | 26 | 0 | 0 |
| **Total** | **78** | **78** | **0** | **0** |

The built-in HTML report was generated at `playwright-report/` by that run. No tests were retried. The report is a local generated artifact and is excluded from version control; CI uploads it with test results for each workflow run.

## Known limitations

- The tests depend on the availability and current behavior of third-party public demo sites and an internet connection.
- The demo sites can change independently of this repository; selectors or workflows may need maintenance if their UI changes.
- Browser binaries are versioned with Playwright and must be installed after dependencies are installed or updated.

## Troubleshooting

- **Browser executable missing:** run `npx playwright install chromium firefox webkit` again after `npm ci`.
- **Linux shared library errors:** run `npx playwright install --with-deps` on a supported Linux distribution.
- **External page unavailable or navigation timeout:** verify network access and the target site's availability; rerun when the public service is reachable.
- **Inspect a failed test:** open `playwright-report/` with `npm run report`, review `test-results/`, or open a retained trace with `npx playwright show-trace <trace.zip>`.
- **Only one browser fails:** run that browser's `test:*` command to isolate the project and inspect its trace and screenshot.
