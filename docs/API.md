# API and data strategy

All routes below start with `/v1`. Money amounts are integer paise. Example scenario:

```json
{"purchase":6000000,"accessories":400000,"maintenance":0,"financing":0,"resale":2800000,"months":24,"condition":"New"}
```

| Method | Endpoint | Notes |
|---|---|---|
| GET | /health | Public |
| GET | /products?q=&limit=50&offset=0 | Demo data only |
| GET | /products/:id | Demo model |
| POST | /forecasts | Scenario body |
| POST | /comparisons | `{left: scenario, right: scenario}` |
| POST | /guest | 30-day opaque guest token, returned once |
| DELETE | /guest | Deletes guest and cascading data |
| GET / POST | /gear | Guest protected; POST body below |
| PATCH / DELETE | /gear/:id | Owned resource only; PATCH replaces editable fields |
| POST | /gear/:id/expenses | `{label, amountPaise, incurredAt}` |
| DELETE | /gear/:id/expenses/:expenseId | Owned resource only |
| POST | /reports | `{title, assumptions}` |
| GET | /reports/:id | Private owner-only report |

For protected calls supply `Authorization: Bearer <token>`. Gear body: `{"name":"iPhone 15","purchaseDate":"2026-12-01","purchasePaise":6000000,"warrantyEnd":null}`. Dates use YYYY-MM-DD. Tokens are generated from 32 random bytes; SHA-256 hashes are stored server-side. No credentials are embedded in the mobile app. If mobile sync is added, store tokens using Expo SecureStore, not AsyncStorage. Implement account linking, revocation/rotation, guest cleanup, production rate limiting, TLS, audit controls, and migration/backup plans before deployment. Current database setup uses `prisma db push` for development only. Private report reads currently recalculate with v1 engine; preserve version-specific algorithms before adding new versions. No public report endpoint exists.

Demo catalog seed and manual estimates are not observations. `CatalogAdapter` is the explicit extension seam for future authorized product/pricing providers. A verified valuation model requires source observations with timestamps, ranges and validation; none are claimed here.
