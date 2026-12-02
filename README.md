# REALCOST — Know the cost. Own the value.

React Native / Expo source implementation based on the approved REALCOST design. Dark-first, light and system appearance; guest-first and local-first. Android/iOS targets, not compiled binaries.

## Start the mobile app

Prerequisites: Node.js 22.13+ (current LTS recommended), npm, and a compatible Expo Go client or local development build. Android Studio/JDK and Xcode are required for local native builds. No backend is required for the offline demo.

```bash
npm install
npm run build:engine
cd apps/mobile
npx expo install --fix
npx expo-doctor
npx expo start
```

Scan the QR code with a compatible Expo Go client, or press `a` / `i` for Android emulator / iOS Simulator. For a development client, `npx expo run:android` or `npx expo run:ios` (macOS). On the web, `npx expo start --web` is available as a development target, but native image sharing is unavailable there. Use the image share on native devices. The dependency versions target Expo SDK 58 (October 2026) and need installation-time verification; no lockfile was generated because registry DNS was blocked here. Do not use force or legacy peer deps to conceal incompatibilities. Resolve them with Expo's package matrix.

Change theme: **Profile → Appearance → dark / light / system**. The choice persists across restarts. The default is dark, per the design brief. Device setting is followed when system is selected.

## Run the API (optional)

From the repository root, after installing dependencies:

```bash
npm run build:engine
docker compose up -d postgres
cp apps/api/.env.example apps/api/.env
npm run prisma:generate -w @realcost/api
npm run db:push -w @realcost/api
npm run api
```

Swagger UI: `http://localhost:3001/docs`; health: `http://localhost:3001/v1/health`. To use API search rather than the bundled catalog, copy `apps/mobile/.env.example` to `apps/mobile/.env` and set `EXPO_PUBLIC_API_URL` to a reachable development address. Restart Metro after editing. For physical phones use a LAN address, not localhost. Use HTTPS for any hosted API; native cleartext restrictions may prevent LAN HTTP on a release build. Android emulator typically uses 10.0.2.2 for the host machine.

The catalog adapter, forecast and comparison endpoints share the same deterministic calculation engine as mobile. Guest-token-protected device, expense and private report persistence endpoints are included but the mobile UI intentionally uses local persistence and does not synchronize them yet. See `docs/API.md`.

## Verify

```bash
npm test
npm run typecheck
npm run test -w @realcost/api
```

Engine tests passed in the creation environment (10/10). Source TS/TSX syntax transpilation passed. Full type checking, native bundling, API/database integration tests and emulator checks need an installed dependency tree; they were not executed here. Follow `docs/QA.md` for the manual smoke checklist. Commit a generated lockfile after successful installation.

## Native build configuration

From `apps/mobile`, after a verified install:

```bash
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android --profile preview
npx eas-cli@latest build --platform ios --profile production
```

Android preview profile generates an APK; production uses store build defaults. iOS signing requires an Apple developer account. Change bundle IDs if necessary. No EAS job was submitted and no APK/IPA is included.

## Implementation scope

- 30 demo smartphone records across nine brands; searchable and manual custom entry. URL matching uses model-name text, not merchant scraping.
- Editable integer-paise purchase, accessories, maintenance, interest/fees, resale, condition and duration. Transparent economic ownership cost, not EMI. Exact deterministic verdict, shared duration, no quality ranking.
- Local My Gear records, purchase/warranty editing, recorded expenses and removal; saved comparisons, recent analyses, privacy reset.
- Native image and text sharing source, three aspect formats; native behavior remains untested. Guest onboarding and future account/radar screens explicitly disclose unavailable integrations.
- Design tokens, accessible minimum targets, responsive scroll layouts, theme-aware status bar, reduced-motion-aware result animation. Native visual parity and accessibility are not verified. Illustrative phone art and platform fonts are used rather than licensed assets or bundled Inter.
- INR only. No live market valuation or resale range, pricing partners, verified confidence, Google/Apple/email sign-in, analytics, cloud sync, notifications, public share links or separate Next.js report site. These need integration and QA before production. No production-readiness claim.

## Layout

`apps/mobile/app` — Expo Router screens; `apps/mobile/src` — theme, reusable UI, forms, state, catalog client; `apps/api` — NestJS, Prisma and PostgreSQL; `packages/calculation-engine` — shared money and demo catalog; `packages/design-tokens` — approved color and design tokens; `docs` — original design, API and QA notes. Development setup uses npm workspaces, not separate cloned projects.
