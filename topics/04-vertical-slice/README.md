# 04. Vertical Slice

Group code by feature instead of by technical layer.

## What it is

Instead of one folder for controllers, one for services and one for repositories, each feature gets its own folder with everything it needs: the endpoint, the validation, the logic and the data access. A slice can pick the simplest technique that fits that one use case.

## The problem it solves

In a layered codebase, adding "cancel order" means editing five folders. Features are what the business asks for, so the code is easier to follow when it is organised the same way.

## How it works

```mermaid
flowchart LR
    R["Request"] --> S1
    R --> S2
    subgraph S1["Slice: create order"]
        A1["Endpoint"] --> B1["Validation"] --> C1["Logic"] --> D1["Query or command"]
    end
    subgraph S2["Slice: cancel order"]
        A2["Endpoint"] --> B2["Rules"] --> C2["Update"]
    end
```

A typical layout looks like this:

```text
orders/
  create/
    CreateOrderController.java
    CreateOrderRequest.java
    CreateOrderHandler.java
  cancel/
    CancelOrderController.java
    CancelOrderHandler.java
  shared/
    Order.java
```

Code that several slices genuinely share goes into a small shared area. Duplication between slices is accepted until a real shared concept appears.

## When to use it

- Teams that work feature by feature.
- Codebases where most changes touch one use case at a time.

## When to avoid it

- When the domain has heavy shared rules that every slice must respect and nobody enforces them.
- When the team has no habit of keeping the shared area small.

## Gains and costs

Gains:

- A change stays in one place.
- Removing a feature means deleting a folder.
- New people find the code for a feature quickly.

Costs:

- Some duplication between slices.
- Needs discipline to avoid inconsistent rules across slices.

## Related topics

- [03. Layered Architecture](../03-layered-architecture/README.md)
- [07. Modular Monolith](../07-modular-monolith/README.md)
- [13. CQRS](../13-cqrs/README.md)

## Questions to check your understanding

1. When is duplicating code between slices better than sharing it?
2. How would you keep domain rules consistent across slices?

---

[Previous: Layered Architecture](../03-layered-architecture/README.md) | [Index](../../README.md) | [Next: CRUD](../05-crud/README.md)
