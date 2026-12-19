# Playwright Automation
![Playwright Tests](https://github.com/prabueselvan/Playwright-Automation/actions/workflows/playwright.yml/badge.svg)

End-to-end UI tests written with [Playwright](https://playwright.dev/) against [Swag Labs](https://www.saucedemo.com), a public demo shop.

## What's covered

- Login with valid and invalid credentials (`tests/specs/login.spec.js`)
- Product sorting, from requirement to test plan to specs (`specs/`, `tests/SHOP-101/`)
- Page Object Model and custom fixtures (`tests/pages/`, `tests/fixtures/`)

## Run the tests

```bash
npm ci
npx playwright install
npx playwright test
npx playwright show-report
```
