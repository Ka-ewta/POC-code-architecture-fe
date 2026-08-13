# vms-plus-maintain-d-fe

Next.js frontend scaffold for the **Maintain-D** app of VMS Plus.

This is an empty scaffold (auth guard + home page). It is deployed as a
**separate application** but is designed to feel like part of
`vms-plus-main-fe`: it's mounted under the `/maintain-d` subpath behind the
same ingress/host, and it reuses the session that `vms-plus-main-fe` creates
on login (SSO via shared `localStorage`, since both apps live on the same
origin in uat/prod). It has **no login page of its own** — see
[`components/authGuard.tsx`](components/authGuard.tsx).

## Prerequisites

- Node.js 20+
- pnpm
- A running `vms-plus-main-be` (for login / shared profile)
- A running `vms-plus-maintain-d-be` (this app's own API)

## Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy the example env file:

   ```bash
   cp .env.local.example .env.local
   ```

3. Edit `.env.local`:

   | Variable | Notes |
   |---|---|
   | `NEXT_PUBLIC_API_URL` | This app's own backend (`vms-plus-maintain-d-be`). Locally: `http://localhost:28082/api`. |
   | `NEXT_PUBLIC_API_KEY` | `X-ApiKey` sent to `vms-plus-maintain-d-be` — must match its `API_KEY`. |
   | `NEXT_PUBLIC_MAIN_API_URL` | `vms-plus-main-be`, used to fetch the shared profile (`/login/profile`). Locally: `http://localhost:2201/api`. |
   | `NEXT_PUBLIC_MAIN_API_KEY` | `X-ApiKey` sent to `vms-plus-main-be`. |
   | `NEXT_PUBLIC_MAIN_APP_URL` | Where to redirect if there's no session (see `authGuard.tsx`). Locally: `http://localhost:2200` (or the local proxy origin, see below). |

4. Run the dev server:

   ```bash
   pnpm dev
   ```

   This starts on **port 2400** with `basePath: "/maintain-d"` (see
   `next.config.ts`), so open:

   ```text
   http://localhost:2400/maintain-d
   ```

## SSO in local dev — important caveat

In production, `vms-plus-main-fe` (`/`) and this app (`/maintain-d`) sit
behind the **same ingress/host**, so they share one browser origin and
therefore share `localStorage` — that's the whole SSO mechanism.

Locally, `main-fe` runs on `:2200` and this app runs on `:2400`. Those are
**different origins**, so `localStorage` is *not* shared and `authGuard.tsx`
will bounce you straight back to `main-fe`. Two ways to actually test the
SSO flow locally:

1. **Recommended** — run the local reverse proxy described in the root-level
   [`../../README-maintain-d.md`](../../README-maintain-d.md), which puts
   both apps behind `http://localhost:8080` (same origin, just like
   production).
2. Quick/manual — log in at `http://localhost:2200`, then manually copy
   `accessToken` / `refreshToken` from that origin's `localStorage` into
   `http://localhost:2400`'s `localStorage` via devtools.

## Routing conventions to be aware of

- **`basePath`/`assetPrefix`** are set to `/maintain-d` in `next.config.ts`
  — every route and asset is automatically served under that prefix. Don't
  hardcode `/maintain-d/...` in `<Link href>` inside this app; Next.js adds
  the prefix for you.
- **API routing is split** in `utils/axiosInstance.ts`: requests are routed
  to either `vms-plus-maintain-d-be` or `vms-plus-main-be` based on the URL
  prefix in `MAINTAIN_D_OWNED_PREFIXES`.
- **Cross-app navigation from `vms-plus-main-fe`** must use plain `<a>` /
  `window.location.href`, not Next's `<Link>`/`router.push` — those try to
  client-side route within `main-fe`'s own router and 404. See
  `vms-plus-main-fe/components/sideBar.tsx` for the pattern.

## Deployment

`values.dev.yml` / `values.uat.yml` / `values.prod.yml` configure:

- `NEXT_PUBLIC_API_URL: "/maintain-d/api"` (relative — same-origin) plus a
  server-only `MAINTAIN_D_BE_INTERNAL_URL` that `next.config.ts`'s
  `rewrites()` proxies `/maintain-d/api/*` to internally.
- `NEXT_PUBLIC_MAIN_API_URL: "/api"` and `NEXT_PUBLIC_MAIN_APP_URL: "/"` —
  also relative, since both apps share a host.
- An `ingress` block exposing this app at path `/maintain-d` on the same
  host as `vms-plus-main-fe-<env>`. (`vms-plus-maintain-d-be` has no
  ingress of its own — it's only reached through this app's rewrites.)

## Running the full stack locally

See the root-level
[`../../README-maintain-d.md`](../../README-maintain-d.md).
