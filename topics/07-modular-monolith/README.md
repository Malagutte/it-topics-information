# 07. Modular Monolith

Portuguese name: Monólito modular

One deployable, with strict boundaries between internal modules.

## What it is

A modular monolith is still a single application, but its code is divided into modules around business capabilities such as orders, payments and inventory. Each module exposes a small public API, hides the rest, and owns its own data.

## The problem it solves

A plain monolith drifts into a tangle because anything can call anything. Microservices fix this with a network wall, but at a large operational price. A modular monolith builds the wall inside the process.

## How it works

```mermaid
flowchart TB
    subgraph APP["One deployable application"]
        O["Orders module"] -->|"public API"| P["Payments module"]
        O -->|"public API"| I["Inventory module"]
    end
    O --- OS[("Schema: orders")]
    P --- PS[("Schema: payments")]
    I --- IS[("Schema: inventory")]
```

Rules are enforced by tooling instead of by good intentions. In Java, package-private visibility, separate Maven or Gradle modules, ArchUnit tests, or Spring Modulith can all fail the build when a module reaches into another. Modules should not join each other's tables. They talk through the public API or through internal events.

## When to use it

- Growing teams that need independence without the cost of services.
- As the step before extracting a service, because a clean module is a ready-made extraction candidate.

## When to avoid it

- Very small applications where the boundaries would only add ceremony.
- When nobody enforces the boundaries. Without enforcement it is just a regular monolith with nicer folder names.

## Gains and costs

Gains:

- Clear ownership and lower coupling.
- Keeps single-deploy simplicity and local transactions.
- Gives a realistic path to services later.

Costs:

- Needs good domain knowledge to draw the boundaries.
- Cross-module queries need deliberate design.

## Related topics

- [01. Monolith](../01-monolith/README.md)
- [04. Vertical Slice](../04-vertical-slice/README.md)
- [19. Strangler Fig](../19-strangler-fig/README.md)
- [29. Evolve Gradually](../29-evolve-gradually/README.md)

## Questions to check your understanding

1. How would you detect, automatically, that the orders module reads a payments table?
2. Which module boundary in your system would be the first extraction candidate and why?

---

[Previous: Request-Response](../06-request-response/README.md) | [Index](../../README.md) | [Next: API Gateway](../08-api-gateway/README.md)
