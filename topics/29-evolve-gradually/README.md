# 29. Evolve Gradually

Portuguese name: Evoluir aos poucos

Start simple and change the architecture in small steps, driven by evidence.

## What it is

Evolutionary architecture accepts that you cannot predict the future needs of a system. Instead of designing the final shape up front, you begin with the simplest design that works, keep it easy to change, and let measurements decide when to add structure.

## The problem it solves

Big up-front design guesses at scale, traffic and boundaries that are usually wrong. Big-bang rewrites fail for the same reason. Small steps limit the cost of each mistake and keep the system delivering value.

## How it works

```mermaid
flowchart LR
    A["Monolith"] --> B["Modular monolith"]
    B --> C["Extract one hot module"]
    C --> D["Async integration via events"]
    D --> E["Specialised data stores"]
    M["Each step needs evidence of a real problem"] -.-> B
    M -.-> C
    M -.-> D
    M -.-> E
```

Techniques that make evolution safe:

1. Seams and clear module boundaries, so parts can be replaced.
2. Feature flags to release and roll back without redeploying.
3. Strangler routing and parallel runs to compare old and new behaviour.
4. Expand and contract database migrations: add the new column, write to both, move readers, then remove the old column.
5. Automated tests and architectural fitness functions that fail the build when a boundary is broken.
6. Short architecture decision records, so the reasons are remembered.

Each step should be reversible, small enough to review, and tied to a problem you can measure.

## When to use it

- Almost always, especially for systems with unclear requirements.

## When to avoid it

- As an excuse to skip design. Gradual does not mean careless: the boundaries you choose early are the ones that make later change cheap.

## Gains and costs

Gains:

- Lower risk.
- Continuous delivery of value.
- Decisions made with real data.

Costs:

- Needs strong testing and delivery habits.
- Requires patience from stakeholders who expect a final architecture on day one.

## Related topics

- [19. Strangler Fig](../19-strangler-fig/README.md)
- [07. Modular Monolith](../07-modular-monolith/README.md)
- [28. When Not to Use a Pattern](../28-when-not-to-use-a-pattern/README.md)
- [01. Monolith](../01-monolith/README.md)

## Questions to check your understanding

1. How would you migrate a column to a new type without downtime using expand and contract?
2. Which fitness function would you add to protect one of your module boundaries?

---

[Previous: When Not to Use a Pattern](../28-when-not-to-use-a-pattern/README.md) | [Index](../../README.md)
