---
name: evolve-training-domain
description: Implement or review changes to the workout planner's training, prescription, adjustment, or scientific projection model. Use for work in src/domain, scientific assertions or lenses, prescription versioning, readiness adjustments, dose and response semantics, or tests of those invariants. Do not use for presentation-only styling or generic repository maintenance.
---

# Evolve Training Domain

Preserve one traceable source of training truth while changing domain behavior or scientific projections.

## Establish the contract

1. Read `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/SCIENCE_MODEL.md`, and `docs/NEXT_STEPS.md` completely.
2. Inspect the affected definitions in `src/domain` and their tests before proposing a new type or rule.
3. Classify every value as intent, prescribed dose, performed work, measured response, estimated exposure, or observed adaptation.
4. State whether each source is planned, effective, or performed. Preserve those stages as separate records.
5. Represent unavailable facts as unknown. Never manufacture a number to satisfy a type or UI.

## Design the change

- Prefer stable ids, explicit unions, readonly collections, and small interfaces.
- Keep domain code framework-independent and deterministic.
- Create an effective version for accepted adjustments; never mutate planned history.
- Treat lenses as projections over shared facts, not alternate workout records.
- Make every derived assertion capable of carrying source record ids, source stage, model or formula version, uncertainty or confidence, and evidence references.
- Keep friendly composite terms decomposable into named capabilities and an explicit aggregation method.
- Keep framework labels in versioned mappings to neutral concepts.

Do not infer tissue load from external load, whole-person fibre type from performance, exclusive energy-system shares, adaptation from intent, or injury certainty from an exercise name.

## Implement and verify

1. Implement pure domain types and rules before store or view orchestration.
2. Add focused tests for history, lineage, unknown handling, removed-work propagation, and multi-goal dose deduplication where relevant.
3. Keep Supabase access in `src/lib`, UI coordination in `src/stores`, and calculations out of components and views.
4. Run the narrowest relevant test during iteration.
5. Run `npm run check` before handing off a completed change.

Report the facts used, the invariant preserved, remaining uncertainty, and the verification result.
