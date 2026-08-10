---
name: capture-supabase-baseline
description: Recover, compare, import, or review the verified schema and migration baseline for the existing Supabase project oly-workout-tracker (socpekfyoxuutuuqsngr). Use for live schema discovery, migration-history reconciliation, RLS auditing, baseline import, or generated TypeScript database types. Do not use to guess an initial schema or for ordinary application features after the baseline exists.
---

# Capture Supabase Baseline

Treat the live database as existing external state and preserve its actual identities and history.

## Prepare safely

1. Read `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/NEXT_STEPS.md`, `supabase/README.md`, and `supabase/migrations/README.md`.
2. Confirm the target is `oly-workout-tracker` with project ref `socpekfyoxuutuuqsngr` before any remote operation.
3. Inspect repository and Supabase CLI linkage state before changing files.
4. Use authenticated Supabase tooling for verified metadata. Never print, copy, or commit passwords, access tokens, database URLs with credentials, or service-role keys.
5. Prefer read-only discovery. Stop and explain the exact blocker if access is missing or a requested step would mutate live data unexpectedly.

## Recover and reconcile

1. Retrieve the actual migration history and current schema; do not reconstruct either from memory.
2. Compare migration history, tables, types, functions, triggers, constraints, indexes, grants, storage policies, and RLS policies where available.
3. Preserve existing names and identities. Record discrepancies rather than silently normalizing them.
4. Import a reviewed baseline into `supabase/migrations` without fabricating a `0001_initial.sql` history.
5. Add future changes only as append-only migrations after the baseline is established.

## Verify security and types

1. Identify every user-owned table and verify that RLS is enabled with appropriate ownership policies.
2. Treat missing or ambiguous ownership protection as a finding, not as implicit safety.
3. Generate TypeScript database types from the linked project only after the schema baseline exists.
4. Keep browser code limited to the public or publishable key.
5. Run repository checks and any available schema or RLS verification.

Report the source inspected, imported history, schema discrepancies, RLS findings, generated artifacts, and commands used for verification. Distinguish verified facts from unresolved unknowns.
