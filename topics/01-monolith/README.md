# 01. Monolith

Portuguese name: Monolito

One application, one deployable unit, one database.

## What it is

A monolith is an application built and deployed as a single unit. Users, orders, payments and reports live in the same codebase, run in the same process and usually share one database. Calling another part of the system is a plain method call.

## The problem it solves

At the start of a product you rarely know where the real boundaries are. Splitting into services too early means paying for network calls, separate pipelines and distributed debugging before you have a single paying user. A monolith lets the team change direction cheaply.

## How it works

```mermaid
flowchart LR
    C["Client"] --> A
    subgraph A["Single application"]
        W["Web layer"] --> B["Business logic"] --> D["Data access"]
    end
    D --> DB[("One database")]
```

Everything ships together. A change to the billing code and a change to the login page go out in the same release. Transactions are simple because every table is in the same database, so a single ACID transaction can cover an order, its payments and its stock update.

## When to use it

- New products and early-stage teams.
- Small teams that can all hold the system in their heads.
- Domains that are still being discovered.

## When to avoid it

- When separate teams constantly block each other on the same release.
- When one part of the system needs very different scaling from the rest.

## Gains and costs

Gains:

- Simple to build, test, deploy and debug locally.
- ACID transactions come for free.
- No network between modules, so no partial failures between them.

Costs:

- The whole application scales as one block.
- A bad deploy or a memory leak affects everything.
- Without discipline the code turns into a tangle, and build times grow.

## Related topics

- [07. Modular Monolith](../07-modular-monolith/README.md)
- [03. Layered Architecture](../03-layered-architecture/README.md)
- [19. Strangler Fig](../19-strangler-fig/README.md)

## Questions to check your understanding

1. Which problems of a monolith are caused by its size, and which by missing internal boundaries?
2. Why is a transaction across three tables trivial here and hard in a distributed system?

---

[Index](../../README.md) | [Next: Client-Server](../02-client-server/README.md)
