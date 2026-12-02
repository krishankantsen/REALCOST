# REALCOST — Phase 1 design handoff

Status: Design review only. No React Native code or backend has been implemented. Approval is required before development.

## Review files
- `realcost-mockups.html`: Self-contained editable HTML/CSS design board, 17 core screens and 2 state boards, theme toggle and links. Open locally in a browser. Screen interiors scroll where needed.
- `realcost-signature-screens.png`: Rendered dark-theme Discover, Analysis, Compare, Verdict.
- `realcost-light-analysis.png`: Rendered light-theme example.
- `design-tokens.json`: Semantic colors, sizes, radii and motion guidance for the eventual React Native theme.

## Navigation
Splash → optional onboarding (3 slides) → Discover → Search → Product Details → Ownership Analysis.
Analysis → Edit Assumptions (sheet) / Compare → Purchase Verdict → Share / My Gear.
Tabs: Discover, Compare, My Gear, Profile. My Gear → Device Details → expense/edit/remove states. Profile → optional Auth. My Gear → Upgrade Radar (roadmap only).

## Components
BrandMark, AppHeader, TabBar, PrimaryButton, SecondaryButton, IconButton, SearchField, CurrencyField, SegmentedChip, ProductCard, ProductArt, ResultCard, BreakdownRow, CostAllocationBar, ResaleRange, CompareCard, ComparisonTable, VerdictReason, GearCard, OwnershipTimeline, SettingsRow, AssumptionsSheet, Skeleton, EmptyState, ErrorState, Toast, ShareCard.

## Behavior for implementation after approval
- Search: debounce queries, cancel stale requests, support recent searches, variants, recognized URL parsing and manual input when unsupported. Preserve labels for condition and data provenance.
- Details and assumptions: validate nonnegative integer minor units, positive duration, editable resale estimate; distinguish missing from zero; show provisional result before applying. Reset restores the original scenario. Sheet supports keyboard, safe area and accessible dismiss.
- Analysis: gross cost = purchase + accessories + maintenance + financing fees/interest; net = gross − resale. Monthly = net / months. Display currency using INR formatting. Do not double-count financed principal. Do not call this EMI. Record methodology and observation timestamps when available. No reliable data = unverified, not a fabricated confidence score.
- Comparison: enforce same duration, disclose any unequal assumptions. Compare exact net cost in minor units; lower cost wins economically, equal cost is similar. Proposed optional similarity threshold requires approval; no arbitrary quality recommendation.
- Gear: confirm removal, allow expense logging, separate recorded amounts from future forecasts; current resale unavailable until supported by observations. Guest local storage and account sync are future implementation work.
- Share: user-initiated native share sheet and image export; 1080×1920, 1080×1080, 1200×675. Use same numeric inputs, period and disclaimer as analysis. Preview shows story layout; square and landscape controls illustrate planned formats rather than functioning exporters.
- Auth: optional Google/Apple/email sign-in; provider SDKs and credentials required. Guest path never blocked. Use secure token storage; explicit privacy consent.
- Radar: conceptual only; do not ship monitoring/alerts in MVP.

## Accessibility and motion
44 pt iOS / 48 dp Android native hit targets (including hit slop); dynamic type and scroll at larger sizes; semantic labels and selected state; logical focus order; numeric readouts announced with units; accessible chart text; color-independent error and comparison labels. Standard motion 180–240 ms, numeric changes 250 ms, sheet 300 ms; respect reduce motion. Mockups use static states; animation specs are guidance rather than tested native motion. Some visual controls are smaller than the target and will require native hit slop or layout adjustments.

## Data, assets and limitations
Sample A: purchase 60,000 + accessories 4,000 − resale 28,000 = 36,000 / 24 = 1,500 INR/month. B: 65,000 + 4,000 − 30,000 = 39,000 / 24 = 1,625 INR/month. Difference 125/month, 3,000 overall. Maintenance/financing zero for both. All pricing and ranges are demonstration values, not live merchant or resale data. The sample ownership cost range is illustrative; no current market valuation has been verified. Smartphone art is CSS illustration, not manufacturer photography. Replace with licensed product assets before release. Icons are inline SVG; preferred typeface Inter with system fallbacks (no bundled font). The review uses a 390×844 iPhone-style viewport. Native Android/iOS behavior, accessibility, actual account integration, calculations, storage, and share exports are not tested or implemented. HTML theme and primary navigation were smoke-tested in Chromium.

## Phase 2 planned architecture
Expo + React Native + TypeScript + Expo Router; TanStack Query, Zustand, Reanimated, Gesture Handler, React Hook Form/Zod, SecureStore. NestJS + PostgreSQL + Prisma; optional Redis/BullMQ; shared integer-money calculation package and design tokens; public report web app as scoped. Confirm stable compatible versions at implementation. Real pricing/resale adapters, authentication credentials and production infrastructure are external dependencies. Add unit, API integration and end-to-end tests plus native build verification before release claims.
