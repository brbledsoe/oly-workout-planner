# Oly Workout Planner

A scientifically traceable Olympic-weightlifting and hybrid-training planner.

This repository is the clean development foundation for the project. It is intentionally a
small, buildable skeleton—not yet a copy of every feature in the deployed prototype or every
object in the live Supabase database.

## Stack

- Vue 3 + TypeScript + Vite
- PrimeVue 4 with the Aura theme
- Tailwind CSS 4
- Pinia + Vue Router
- Supabase
- Vitest + ESLint + Vue TypeScript checking

## Start locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app works as a local skeleton without Supabase credentials. To connect the existing
`oly-workout-tracker` project, place its project URL and publishable client key in `.env.local`.
Never put a service-role key in this application.

Authenticated application routes are available at `/workouts` and `/program`. Unauthenticated
visitors are sent to `/login`, with their intended destination preserved. Email/password sign-in
works through Supabase Auth; Google sign-in additionally requires a configured Google provider and
matching redirect URLs in the Supabase dashboard.

## Quality checks

```bash
npm run check
```

This runs linting, TypeScript/Vue checks, behavioral tests and the production build.

## Deployment

Production hosting uses Railway with the repository `Dockerfile`, Caddy SPA fallback and `/health`
endpoint. Railway must provide these build-time variables:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

See [Deployment](docs/DEPLOYMENT.md) for the deployment flow, verification checklist and current
source-of-truth boundaries.

## Project documents

- [Project context](docs/PROJECT_CONTEXT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Scientific model](docs/SCIENCE_MODEL.md)
- [Next steps](docs/NEXT_STEPS.md)

## Current status

The skeleton establishes:

- a usable application shell;
- PrimeVue and Tailwind styling;
- an optional Supabase client boundary;
- separate planned, effective and performed prescription states;
- eight stable developer-facing scientific lenses;
- a tested session-adjustment invariant;
- CI and permanent Codex instructions;
- persistent Supabase authentication and protected route foundations;
- Railway-ready container hosting with client-side routing support.

The live Supabase database already has a substantial schema and migration history. The placeholder
files in `supabase/migrations` are not an authoritative baseline and must not be applied to the live
project. Capture and review the verified baseline before making database changes.

Live prototype: <https://oly-workout-planner.brbledsoe-m.chatgpt.site>

Railway app: <https://oly-workout-planner-production.up.railway.app>

Supabase project: <https://supabase.com/dashboard/project/socpekfyoxuutuuqsngr>
