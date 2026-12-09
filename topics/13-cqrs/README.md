# 13. CQRS

Use separate models for changing data and for reading it.

## What it is

Command Query Responsibility Segregation splits an application into a command side, which validates and applies changes, and a query side, which answers questions. Each side has a model shaped for its own job. The two sides can share a database or use different stores.

## The problem it solves

One model rarely suits both writing and reading. Writes need rich validation and consistency. Reads need flat, denormalised, fast shapes, often joining data from many places.

## How it works

```mermaid
flowchart LR
    C["Client"] -->|"command"| CM["Command side"]
    CM --> WDB[("Write store")]
    WDB -->|"events or sync"| P["Projection"]
    P --> RDB[("Read store")]
    C -->|"query"| Q["Query side"]
    Q --> RDB
```

In its lightest form, CQRS is two sets of classes over the same database: commands go through the domain model, queries use direct SQL or a view. In the heavier form, the write side emits events and a projection updates a separate read store, which makes reads eventually consistent.

## When to use it

- Read and write loads or shapes differ a lot.
- Complex domain on the write side with many read views.

## When to avoid it

- Plain CRUD.
- When the team cannot yet operate eventual consistency.

## Gains and costs

Gains:

- Each side can be optimised and scaled separately.
- Read models are simple and fast.

Costs:

- More code and more moving parts.
- With separate stores, readers can see stale data for a moment.

## Related topics

- [21. Event Sourcing](../21-event-sourcing/README.md)
- [14. Read Replicas](../14-read-replicas/README.md)
- [05. CRUD](../05-crud/README.md)
- [04. Vertical Slice](../04-vertical-slice/README.md)

## Questions to check your understanding

1. Can you use CQRS without event sourcing? Without separate databases?
2. How should the UI behave when a read model is a few seconds behind?

---

[Previous: Outbox Pattern](../12-outbox-pattern/README.md) | [Index](../../README.md) | [Next: Read Replicas](../14-read-replicas/README.md)
