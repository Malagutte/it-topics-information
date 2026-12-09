# 12. Outbox Pattern

Write the event into the database in the same transaction as the data, then publish it from there.

## What it is

The outbox pattern solves the dual-write problem. A service must update its database and publish an event, but the database and the broker cannot share one transaction. Instead the service writes the event into an `outbox` table in the same transaction as the business change. A separate relay reads that table and publishes to the broker.

## The problem it solves

If you save the order and then publish the event, a crash between the two steps loses the event. If you publish first and the save fails, you announced something that never happened. Both leave other services with a wrong picture.

## How it works

```mermaid
sequenceDiagram
    participant S as Service
    participant DB as Database
    participant R as Relay
    participant B as Broker
    S->>DB: BEGIN
    S->>DB: INSERT order
    S->>DB: INSERT outbox event
    S->>DB: COMMIT
    R->>DB: Read unpublished events
    R->>B: Publish
    R->>DB: Mark as published
```

The relay can be a poller that runs on a schedule, or change data capture such as Debezium reading the database log. Either way the guarantee is at-least-once: the relay may publish an event, crash before marking it, and publish it again. Consumers therefore need to be idempotent.

## Example

```sql
CREATE TABLE outbox (
    id             UUID PRIMARY KEY,
    aggregate_type VARCHAR(100) NOT NULL,
    aggregate_id   VARCHAR(100) NOT NULL,
    event_type     VARCHAR(100) NOT NULL,
    payload        JSONB        NOT NULL,
    created_at     TIMESTAMP    NOT NULL DEFAULT now(),
    published_at   TIMESTAMP
);
```

```java
@Transactional
public void placeOrder(PlaceOrder command) {
    Order order = orders.save(Order.from(command));
    outbox.save(OutboxEvent.of("Order", order.getId(), "OrderPlaced", toJson(order)));
}
```

A poller can pick rows with `SELECT ... WHERE published_at IS NULL ORDER BY created_at LIMIT 100 FOR UPDATE SKIP LOCKED`, which lets several relay instances work without taking the same rows.

## When to use it

- Any service that changes data and must announce it reliably.
- Systems that cannot afford lost or phantom events.

## When to avoid it

- When no other system depends on the event.
- When the broker can take part in a real distributed transaction and the cost is acceptable.

## Gains and costs

Gains:

- The event is stored if and only if the change is stored.
- Works with ordinary relational databases.

Costs:

- An extra table and a relay to operate.
- Slight publishing delay.
- At-least-once delivery, so duplicates are possible.

## Related topics

- [09. Event-Driven Architecture](../09-event-driven-architecture/README.md)
- [18. Idempotency](../18-idempotency/README.md)
- [20. Saga](../20-saga/README.md)
- [21. Event Sourcing](../21-event-sourcing/README.md)

## Questions to check your understanding

1. Why does a try/catch around the publish call not solve the dual-write problem?
2. What would the relay do if it crashed after publishing and before marking the row?

---

[Previous: Point-to-Point Queues](../11-point-to-point-queues/README.md) | [Index](../../README.md) | [Next: CQRS](../13-cqrs/README.md)
