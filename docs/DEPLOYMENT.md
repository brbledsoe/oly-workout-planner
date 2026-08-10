# Deployment

## Production topology

The application remains a Vue 3, TypeScript and Vite single-page application. Railway builds the
repository `Dockerfile`, which compiles the Vite bundle and serves `dist` with Caddy. Caddy exposes
`/health`, compresses responses and falls back to `index.html` for client-side routes.

Supabase remains the backend and authentication provider. The browser receives only the project URL
and publishable client key at build time. Never add a service-role key to Railway, Vite variables or
the repository.

## Railway configuration

Project: `oly-workout-planner`

Service: `oly-workout-planner`

Health check: `/health`

Required build-time variables:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Railway rebuilds the frontend when either value changes because Vite embeds `VITE_` variables in the
compiled browser bundle. The checked-in `railway.json` selects the Dockerfile builder, configures the
health check and limits restart retries.

## Supabase authentication

The application initializes the current Supabase session before mounting and subscribes to auth
state changes. `/workouts` and `/program` require a session. The login flow preserves a safe local
redirect target and rejects external redirect values.

Email/password authentication uses the project's existing Supabase Auth configuration. Google OAuth
requires the Google provider to be enabled separately in Supabase. Add the final Railway origin and
`<origin>/auth/callback` to the Supabase Auth URL configuration before treating Google sign-in as
verified.

## Database source of truth

As verified read-only on 2026-08-10, Supabase project `oly-workout-tracker`
(`socpekfyoxuutuuqsngr`) is healthy and contains ten live migrations plus an extensive public schema.
The inspected public tables all had RLS enabled, and the security advisor returned no findings.

The repository's `supabase/migrations` directory still contains placeholders and does not represent
that live history. Do not run those placeholders against Supabase. Recover and review the live
baseline with the repository's `capture-supabase-baseline` skill before any schema mutation.

## Release checklist

1. Run `npm run check`.
2. Build the `Dockerfile` locally when Docker is available.
3. Commit and push the intended Git branch.
4. Confirm the Railway deployment is sourced from that branch and passes `/health`.
5. Generate a Railway public domain and load `/`, `/login` and a nested protected route directly.
6. Confirm an unauthenticated protected route redirects to login and preserves its destination.
7. Verify an email/password session persists after refresh.
8. Verify Google sign-in only after its provider and redirect URLs are configured.

## Legacy prototype

The ChatGPT Site at <https://oly-workout-planner.brbledsoe-m.chatgpt.site> remains a reference
prototype. Railway is the code-owned application deployment; the legacy prototype should remain
available until its useful behavior has been intentionally migrated and reviewed.
