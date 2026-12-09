# 19. Strangler Fig

Replace a legacy system piece by piece behind a routing layer.

## What it is

The strangler fig pattern migrates a legacy system gradually. A facade or proxy sits in front of it. New implementations take over one capability at a time, and traffic for that capability is routed to the new code. When the old parts have no traffic left, they are removed. The name comes from the fig that grows around a tree until it replaces it.

## The problem it solves

A full rewrite means years of work with no delivered value, a moving target in the old system, and a risky switch-over day. Many rewrites never finish.

## How it works

```mermaid
flowchart LR
    C["Clients"] --> F["Routing facade"]
    F -->|"/billing"| N["New service"]
    F -->|"everything else"| L["Legacy system"]
    N --> ND[("New database")]
    L --> LD[("Legacy database")]
```

Typical steps: pick a small, valuable slice, build it in the new system, route a small percentage of traffic to it, compare results, then move all of it and retire that part of the legacy code. Repeat. Data is the hard part, so plan how the new and old stores stay in sync during the overlap. An anti-corruption layer often protects the new code from the old model.

## When to use it

- Moving off a legacy system that must keep running.
- Extracting services from a monolith.

## When to avoid it

- Systems small enough to rewrite in a few weeks.
- When the legacy system has no seam where traffic can be intercepted.

## Gains and costs

Gains:

- Value is delivered continuously.
- Each step is small and reversible.
- Risk is spread over time.

Costs:

- Two systems run in parallel for a long time.
- The facade is a new critical component.
- Data synchronisation can be complex.

## Related topics

- [22. Anti-Corruption Layer](../22-anti-corruption-layer/README.md)
- [07. Modular Monolith](../07-modular-monolith/README.md)
- [08. API Gateway](../08-api-gateway/README.md)
- [29. Evolve Gradually](../29-evolve-gradually/README.md)

## Questions to check your understanding

1. How would you choose the first slice to migrate?
2. What can you do to roll back if the new implementation returns different results?

---

[Previous: Idempotency](../18-idempotency/README.md) | [Index](../../README.md) | [Next: Saga](../20-saga/README.md)
