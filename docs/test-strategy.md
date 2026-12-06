# Test strategy

SentinelQA demonstrates a layered quality-engineering approach against a deterministic local sample service.

## Test layers

| Layer | Coverage | Purpose |
|---|---|---|
| API smoke | health endpoint | service readiness |
| API contract | product response shape and types | detect schema drift |
| API functional | order creation and total calculation | validate business behavior |
| API negative | invalid quantity and unknown product | validate error handling |
| UI functional | catalogue visibility and order action | verify user-facing workflow |

## Reliability controls

- Playwright trace, screenshot, and video are retained on failure.
- CI uses a bounded retry to expose transient failures without hiding them.
- Tests use a local web server and synthetic data; no third-party demo site is required.
- Assertions use accessible roles and observable outcomes rather than arbitrary sleeps.

## Known limitations

This is a test harness and sample application, not a production commerce system. It has no database, authentication, payment processing, or real inventory. The demo server uses in-memory static catalogue data.
