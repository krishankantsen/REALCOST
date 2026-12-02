# QA and release gates

## Executed in source-generation environment
- Engine TypeScript compilation and Node test runner: 10 tests, all passed.
- Syntax transpilation for all authored TS/TSX files: zero syntax diagnostics. This is not dependency-aware type checking.
- Npm registry DNS lookup failed (`EAI_AGAIN`); dependencies, Prisma client generation, mobile simulator, Metro bundling, native share and backend integration could not be run.

## Manual end-to-end checks after installation (not executed)
1. Fresh install, onboarding → skip or finish → Discover. Relaunch: onboarding remains completed.
2. Profile → light → navigate all screens → relaunch. Repeat for dark and system; change OS theme in system mode. Test large text and screen reader on both platforms.
3. Choose iPhone 15 from Discover; enter 60000 purchase, 4000 accessories, 28000 resale, 24 months, 0 fees/maintenance. Verify ₹36,000 net and ₹1,500/mo. Edit duration and resale; confirm unverified label and no automatic resale model.
4. Compare Galaxy S24 at 65000, 4000, 30000 and same 24 months: ₹1,625/mo, ₹125/mo difference, iPhone lower. Test equal and negative net cases; verify labels distinguish economic cost from EMI. Cancel search and confirm pair unchanged.
5. Search by model, invalid URL, recognized URL, empty result, manual model and invalid numeric fields. With API configured, test unavailable server and retry.
6. Save device, edit date/price, add expense, remove expense, relaunch, confirm persistence. Check invalid date/amount, privacy reset, remove confirmations.
7. Save comparison, reopen from profile, remove. Share story/square/landscape and text using native share sheets. Test long model names and different screen sizes; ensure no clipping and proper exported pixels.
8. With database up, execute HTTP test and separately test invalid/expired guest tokens, cross-guest isolation for device/expense/report operations, cascade deletion and API errors.
9. Verify native build on real Android/iOS, all safe areas, keyboard, tab navigation, accessibility, reduced motion, image export and production package versions. Run security and dependency audits before release.
