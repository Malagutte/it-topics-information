# 11. Point-to-Point Queues

Portuguese name: Filas ponto a ponto

Each message is handled by exactly one consumer.

## What it is

A producer puts messages on a queue. Several consumers may listen, but each message goes to just one of them. The queue holds messages until a consumer takes them and acknowledges them.

## The problem it solves

Some work should be done once and not on the request path: sending email, generating a PDF, resizing images. A queue lets the web request return quickly and lets a pool of workers drain the backlog at a steady rate.

## How it works

```mermaid
flowchart LR
    P["Producer"] --> Q["Queue"]
    Q --> W1["Worker 1"]
    Q --> W2["Worker 2"]
    Q -.->|"after N failed attempts"| DLQ["Dead-letter queue"]
```

A worker receives a message, processes it, then acknowledges it. If it crashes before acknowledging, the broker redelivers the message to another worker. Messages that keep failing are moved to a dead-letter queue so they do not block the rest.

## When to use it

- Background jobs and long-running tasks.
- Load levelling when traffic arrives in bursts.

## When to avoid it

- When several different services must each see the message. Use publish/subscribe.
- When strict global ordering is required and parallel workers are needed.

## Gains and costs

Gains:

- Smooths load spikes.
- Workers scale horizontally.
- Failures can be retried safely.

Costs:

- No immediate result for the producer.
- Redelivery means duplicates are possible.
- Parallel consumers can break ordering.

## Related topics

- [10. Publish/Subscribe](../10-publish-subscribe/README.md)
- [16. Retry with Backoff](../16-retry-with-backoff/README.md)
- [18. Idempotency](../18-idempotency/README.md)
- [09. Event-Driven Architecture](../09-event-driven-architecture/README.md)

## Questions to check your understanding

1. What does a dead-letter queue protect you from?
2. How do you handle a poison message that always fails?

---

[Previous: Publish/Subscribe](../10-publish-subscribe/README.md) | [Index](../../README.md) | [Next: Outbox Pattern](../12-outbox-pattern/README.md)
