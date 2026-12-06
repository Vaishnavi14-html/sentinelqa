# SentinelQA — Quality Engineering & Automation Platform

SentinelQA is a Playwright-based quality-engineering project that demonstrates API contract testing, positive and negative functional coverage, browser workflow automation, deterministic test data, CI execution, and failure diagnostics.

> **Status: v0.1 foundation.** The repository contains a local sample service and executable Playwright UI/API tests. External service integrations, test management synchronization, advanced flaky-test analytics, and production-scale parallel execution are not implemented yet.

## Implemented

- Playwright test runner with Chromium project configuration
- API smoke and response-contract checks
- Positive and negative order API tests
- Browser tests for catalogue rendering and order submission
- Local deterministic demo server; no third-party website dependency
- Failure traces, screenshots, video, and HTML report
- GitHub Actions workflow with browser installation and report artifact
- Test strategy and known limitations documentation

## Stack

Node.js 22, Playwright Test, JavaScript, GitHub Actions.

## Run locally

```bash
npm install
npx playwright install chromium
npm test
```

Playwright starts the local sample application automatically. To start it manually, run `npm start` and open http://127.0.0.1:4173.

## Reports

After a run:

```bash
npm run report
```

The HTML report and failure artifacts are generated locally under `playwright-report/` and `test-results/`.

## Structure

```text
src/                   deterministic demo service and UI
tests/                 API and browser tests
playwright.config.js   runner, browser, web-server and diagnostics config
.github/workflows/     CI pipeline
docs/                  test strategy and scope
```

## Roadmap

1. **Foundation (current):** deterministic API/UI target, Playwright tests, CI, failure artifacts.
2. **Advanced automation:** reusable auth/storage-state fixtures, schema versioning, visual checks, accessibility scans.
3. **Quality analytics:** flaky-test classification, historical trend reporting, quarantine policy, test ownership metadata.
4. **Enterprise workflow:** test management integration, environment matrix, secrets handling, parallel sharding, and release gates.

See [test strategy](docs/test-strategy.md) for coverage boundaries and design decisions.
