# 20. Saga

A business transaction across services built from local transactions and compensations.

## What it is

A saga is a sequence of local transactions, one per service. If a step fails, the saga runs compensating actions that undo the earlier steps, such as refunding a payment. There is no global lock and no distributed transaction.

## The problem it solves

When data is split across services, one database transaction can no longer cover "create order, charge card, reserve stock". Two-phase commit is rarely available and hurts availability when it is.

## How it works

```mermaid
sequenceDiagram
    participant O as Orchestrator
    participant P as Payment
    participant I as Inventory
    O->>P: Charge card
    P-->>O: Charged
    O->>I: Reserve stock
    I-->>O: Out of stock
    O->>P: Refund card (compensation)
    P-->>O: Refunded
    O->>O: Mark order as failed
```

There are two styles. In choreography, services react to each other's events and no one is in charge. It is simple for short flows and hard to follow in long ones. In orchestration, a coordinator tells each service what to do and tracks progress, which makes the flow explicit and easier to monitor. Every step and every compensation must be idempotent, and the intermediate states are visible to users, for instance an order that is "pending" for a moment.

## When to use it

- Multi-service business processes that need all-or-nothing outcomes at the business level.
- Bookings, orders and payments across independently owned services.

## When to avoid it

- When one local transaction can do the job.
- When compensation is impossible, for example for an email that has already been sent.

## Gains and costs

Gains:

- No distributed locks.
- Services stay autonomous and available.

Costs:

- Eventual consistency.
- Compensation logic is hard to design and test.
- Complex failure modes and timeouts.

## Related topics

- [12. Outbox Pattern](../12-outbox-pattern/README.md)
- [09. Event-Driven Architecture](../09-event-driven-architecture/README.md)
- [18. Idempotency](../18-idempotency/README.md)
- [21. Event Sourcing](../21-event-sourcing/README.md)

## Questions to check your understanding

1. Which of your business operations cannot be compensated?
2. When would you pick orchestration over choreography?

---

[Previous: Strangler Fig](../19-strangler-fig/README.md) | [Index](../../README.md) | [Next: Event Sourcing](../21-event-sourcing/README.md)
