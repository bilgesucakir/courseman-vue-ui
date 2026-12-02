# Project Status: web client

Kursbul web client (Vue). **Read this first if you're new.** It says what's done, what's next and how to contribute. Updated in the same change as the work it describes.

_Last updated: 2026-12-03_

## 1. Where we are

| Step | Status | Notes |
|---|---|---|
| Project skeleton (Vite, Vue 3, TS strict, router, pinned deps) | Done | `npm run typecheck` and `npm run build` pass; `npm audit` shows 0 vulnerabilities |
| API client (fetch wrapper, typed errors, one refresh retry) | Done | `src/api/` |
| Session store (access token in memory, refresh token in sessionStorage) | Done | `src/auth/session.ts`; decision in [auth.md](auth.md) |
| Screens: login, register, verify email, forgot password, social sign-up, home | Done, not yet tried against a running API by a person | |
| Google sign-in | Built, needs `VITE_GOOGLE_CLIENT_ID` to try | Button hidden when empty |
| Apple sign-in | Built, only works on `kursbul.app` | Disabled on localhost |
| Feature screens | Planned as UI steps 1–11 (section 3) | After the API has them |

## 2. Done so far

| Date | What |
|---|---|
| 2026-12-02 | Skeleton and all auth screens (Turkish UI), router guards, docs |
| 2026-12-02 | Product renamed from Courseman to Kursbul (names, domains kursbul.app / api.kursbul.app, Apple Services ID com.kursbul.web, repo names) |
| 2026-12-03 | Cloudflare Workers deploy prepared: wrangler config, CSP and cache headers, API base URL joining, deploy guide |

## 3. UI steps (web)

The API is finished first (API steps 1–9 in the API repo's `docs/STATUS.md`). Each UI step starts when the API step it needs is done. Every step is a card on the board (prefix `[FE]`).

| # | Step | Needs API step | Status |
|---|---|---|---|
| UI 1 | **App shell and building blocks:** layout and navigation, form components, error and loading states, toasts, responsive design, accessibility, English strings file, test runner choice | – | ⏳ Open |
| UI 2 | **Account:** profile, change password, linked logins (Google / Apple link and unlink), log out everywhere, delete account; real terms / privacy texts and versions | Auth (done) | ⏳ Open |
| UI 3 | **Providers:** create and edit the provider page, managers (owner / staff, invites), locations with accessibility and a map, service areas | 1, 2 | ⏳ Open |
| UI 4 | **Courses (provider side):** create and edit courses with the type rules (Eğitim grades, sports-only fields), schedule, fees, equipment, publish | 1, 3 | ⏳ Open |
| UI 5 | **Users and applicants:** profile, the people a user acts for (children), branch interests | 4 | ⏳ Open |
| UI 6 | **Search and course page:** filters (type, branch, lesson format, age / grade, distance), list and map, course page | 5 | ⏳ Open |
| UI 7 | **Applications:** apply flow (user), application inbox and status changes (provider) | 6 | ⏳ Open |
| UI 8 | **Course space:** announcements, events, notifications | 7 | ⏳ Open |
| UI 9 | **Chat, reviews, reports** | 8 | ⏳ Open |
| UI 10 | **Provider stats dashboard and admin pages** | 9 | ⏳ Open |
| UI 11 | **Deploy to `kursbul.app`:** hosting, Content-Security-Policy, Google and Apple sign-in tested there | API deploy | 🔄 Partly: deploy prepared (`wrangler.jsonc`, `public/_headers`, [deploy-cloudflare.md](deploy-cloudflare.md)); owner still connects Cloudflare and tests sign-in there |

Mobile apps (Swift iOS, Kotlin + Jetpack Compose Android) start after the web app; they are `[Later]` cards on the board.

## 4. Next steps

1. Finish the API (API repo, steps 1–9). UI work starts with UI 1 when the owner says so.
2. Owner tries Google sign-in locally (steps in the README) and reports problems.

## 5. Open decisions

- Refresh token in an httpOnly secure cookie instead of sessionStorage: needs an API change (see [auth.md](auth.md)).
- Test runner and linting: not chosen; each new package needs an advisory check and approval first (part of UI 1).
- Real terms / privacy texts and versions (`src/constants.ts` has placeholders; part of UI 2).
## 6. How to contribute

1. Read [../CLAUDE.md](../CLAUDE.md) (rules) and [auth.md](auth.md).
2. `npm ci`, copy `.env.example` to `.env.local`, run the API with the `local` profile, `npm run dev`.
3. Work on a feature branch, small steps. Ask before commit / push. Open a PR.
4. Before the PR: `npm run typecheck`, `npm run build`, `npm audit`. Update the docs in the same change.
