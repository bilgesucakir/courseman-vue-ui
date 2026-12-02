# Project Status: web client

Courseman web client (Vue). **Read this first if you're new.** It says what's done, what's next and how to contribute. Updated in the same change as the work it describes.

_Last updated: 2026-12-02_

## 1. Where we are

| Step | Status | Notes |
|---|---|---|
| Project skeleton (Vite, Vue 3, TS strict, router, pinned deps) | Done | `npm run typecheck` and `npm run build` pass; `npm audit` shows 0 vulnerabilities |
| API client (fetch wrapper, typed errors, one refresh retry) | Done | `src/api/` |
| Session store (access token in memory, refresh token in sessionStorage) | Done | `src/auth/session.ts`; decision in [auth.md](auth.md) |
| Screens: login, register, verify email, forgot password, social sign-up, home | Done, not yet tried against a running API by a person | |
| Google sign-in | Built, needs `VITE_GOOGLE_CLIENT_ID` to try | Button hidden when empty |
| Apple sign-in | Built, only works on `test.courseman.app` | Disabled on localhost |
| Provider features (courses, applications, ...) | Not started | After the API has them |

## 2. Done so far

| Date | What |
|---|---|
| 2026-12-02 | Skeleton and all auth screens (Turkish UI), router guards, docs |

## 3. Next steps

1. Owner tries the login flow locally (steps in the README) and reports problems.
2. Deploy to `test.courseman.app` with a CSP (see [auth.md](auth.md)), then test Google and Apple there.
3. Decide the real terms / privacy texts and versions (`src/constants.ts` has placeholders).
4. Change password and linked login methods (API already has the endpoints).
5. Add the English strings file.
6. Tests (unit tests for the API client and session; needs an owner-approved test runner, no packages added yet).
7. Provider screens, once the API exposes them.

## 4. Open decisions

- Refresh token in an httpOnly secure cookie instead of sessionStorage: needs an API change (see [auth.md](auth.md)).
- Test runner and linting: not chosen; each new package needs an advisory check and approval first.

## 5. How to contribute

1. Read [../CLAUDE.md](../CLAUDE.md) (rules) and [auth.md](auth.md).
2. `npm ci`, copy `.env.example` to `.env.local`, run the API with the `local` profile, `npm run dev`.
3. Work on a feature branch, small steps. Ask before commit / push. Open a PR.
4. Before the PR: `npm run typecheck`, `npm run build`, `npm audit`. Update the docs in the same change.
