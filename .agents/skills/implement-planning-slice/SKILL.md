---
name: implement-planning-slice
description: Build or review one end-to-end Oly Workout Planner feature across domain rules, application state, persistence boundaries, Vue presentation, and tests. Use for planner workflows such as goals, scheduling, deterministic plan generation, calendar or workout details, readiness adjustment, execution logging, and scientifically traceable lens views. Do not use for isolated domain-model changes or live-schema baseline recovery.
---

# Implement Planning Slice

Deliver one coherent user workflow without collapsing the planner's distinct fact stages.

## Frame the slice

1. Read `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/SCIENCE_MODEL.md`, and `docs/NEXT_STEPS.md` completely.
2. Describe the user action, visible result, persisted facts, derived views, and acceptance evidence.
3. Map the slice onto the relevant sequence: goals and constraints, planned prescription, decision, effective prescription, performed work, observations, projections, presentation.
4. Include only the stages the feature needs, but never merge stages to save implementation effort.
5. Inspect existing components, stores, routes, domain types, adapters, and tests before adding new surfaces.

## Implement by layer

1. Add or refine stable contracts and pure rules in `src/domain`.
2. Put external clients and persistence mapping in `src/lib`.
3. Coordinate use cases in `src/stores` without making a store the scientific source of truth.
4. Render and collect intent in `src/views` and `src/components`; consume derived values rather than calculating unversioned physiology there.
5. Keep planned-versus-effective differences visible whenever an adjustment is involved.
6. Attach explanations and lineage to recommendations or projections instead of returning unexplained scores.

If the slice requires unverified live database structure, do not invent tables or migrations. Define only a reversible application boundary when useful, and report schema capture as a prerequisite.

## Verify the behavior

- Test the primary user path and the domain invariant it depends on.
- Add adversarial coverage for unknown values, rejected or session-only adjustments, removed dependent work, and duplicated goal attribution when relevant.
- Check that one performed activity is recorded once even if it supports multiple goals.
- Run focused tests while iterating, then run `npm run check`.

Hand off the completed user behavior, affected layers, preserved invariants, deferred external dependencies, and verification result.
