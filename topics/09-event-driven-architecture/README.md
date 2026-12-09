# 09. Event-Driven Architecture

Portuguese name: Arquitetura orientada a eventos

Components react to events that describe facts that already happened.

## What it is

In an event-driven system, a component publishes an event such as `OrderPlaced` when something happens. Other components subscribe and react on their own. The publisher does not know who listens, and does not wait.

## The problem it solves

When placing an order must also trigger billing, stock, email and analytics, a direct-call design makes the order service know about all of them. Each new reaction means changing the order service.

## How it works

```mermaid
flowchart LR
    O["Order service"] -->|"OrderPlaced"| B["Message broker"]
    B --> BI["Billing"]
    B --> SH["Shipping"]
    B --> N["Notifications"]
```

An event is a past-tense fact, not a command. Names like `PaymentConfirmed` describe what happened, while `ChargeCard` tells somebody what to do. Events flow through a broker such as Kafka, RabbitMQ or a cloud queue service. Consumers process them at their own pace and keep their own state.

## When to use it

- One fact must trigger several independent reactions.
- Parts of the system should evolve and scale separately.
- Workflows that tolerate eventual consistency.

## When to avoid it

- When the caller needs an immediate, consistent answer.
- Small systems where a method call would do.
- When the team has no tracing or monitoring for asynchronous flows.

## Gains and costs

Gains:

- Producers and consumers are loosely coupled.
- New consumers can be added without touching the producer.
- Spikes are absorbed by the broker.

Costs:

- Eventual consistency.
- Flows are harder to follow and debug.
- Duplicates, ordering and schema changes need explicit handling.

## Related topics

- [10. Publish/Subscribe](../10-publish-subscribe/README.md)
- [11. Point-to-Point Queues](../11-point-to-point-queues/README.md)
- [12. Outbox Pattern](../12-outbox-pattern/README.md)
- [20. Saga](../20-saga/README.md)
- [21. Event Sourcing](../21-event-sourcing/README.md)

## Questions to check your understanding

1. What is the difference between an event and a command?
2. How would you trace one business request across five asynchronous consumers?

---

[Previous: API Gateway](../08-api-gateway/README.md) | [Index](../../README.md) | [Next: Publish/Subscribe](../10-publish-subscribe/README.md)
