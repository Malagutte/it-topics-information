# 10. Publish/Subscribe

A message sent to a topic is delivered to every subscriber.

## What it is

In publish/subscribe, a publisher sends a message to a topic. The broker delivers a copy to each subscriber. Publishers and subscribers know only the topic, never each other.

## The problem it solves

One event often interests many consumers. Having the publisher call each one directly couples it to all of them.

## How it works

```mermaid
flowchart LR
    P["Publisher"] --> T["Topic: payments.confirmed"]
    T -->|"copy"| S1["Subscriber: invoicing"]
    T -->|"copy"| S2["Subscriber: analytics"]
    T -->|"copy"| S3["Subscriber: email"]
```

Each subscriber gets its own copy and its own position in the stream. Brokers like Kafka add consumer groups: instances in the same group share the work, while different groups each receive every message. Delivery is usually at-least-once, so subscribers should handle duplicates.

## When to use it

- Broadcasting a fact to several independent consumers.
- Feeding analytics, search indexes and caches from the same stream.

## When to avoid it

- When exactly one worker must handle each job. Use a queue.
- When the publisher needs a reply from the subscriber.

## Gains and costs

Gains:

- Easy to add subscribers.
- Publisher stays unaware of its audience.

Costs:

- Slow or broken subscribers need their own lag monitoring.
- Message formats become shared contracts that are hard to change.

## Related topics

- [11. Point-to-Point Queues](../11-point-to-point-queues/README.md)
- [09. Event-Driven Architecture](../09-event-driven-architecture/README.md)
- [18. Idempotency](../18-idempotency/README.md)

## Questions to check your understanding

1. How do consumer groups combine broadcast and work sharing?
2. What happens to a subscriber that was offline when a message was published?

---

[Previous: Event-Driven Architecture](../09-event-driven-architecture/README.md) | [Index](../../README.md) | [Next: Point-to-Point Queues](../11-point-to-point-queues/README.md)
