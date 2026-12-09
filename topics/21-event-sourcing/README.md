# 21. Event Sourcing

Store the sequence of events as the source of truth and derive state from it.

## What it is

Instead of saving the current state of an entity, event sourcing saves every change as an immutable event, appended to a log. The current state is computed by replaying the events. A bank account is the classic example: the statement is the truth and the balance is derived.

## The problem it solves

Normal updates overwrite history. You lose the reasons behind a change, and you cannot answer questions like "what did this order look like last Tuesday?" without building extra audit tables.

## How it works

```mermaid
flowchart LR
    CMD["Command"] --> AGG["Aggregate: validates against past events"]
    AGG -->|"append"| ES[("Event store")]
    ES -->|"stream"| PRJ["Projection"]
    PRJ --> RM[("Read model")]
    ES -->|"replay"| AGG
```

Commands are checked against the aggregate's state, which is rebuilt from its events. If valid, new events are appended. Projections subscribe to the stream and build read models. For long histories, snapshots store a saved state so replay starts from there. Events are never edited, so a mistake is fixed with a new, corrective event.

## Example

```java
sealed interface AccountEvent permits Deposited, Withdrawn {}
record Deposited(long cents) implements AccountEvent {}
record Withdrawn(long cents) implements AccountEvent {}

long balance(List<AccountEvent> events) {
    long balance = 0;
    for (AccountEvent event : events) {
        if (event instanceof Deposited d) balance += d.cents();
        else if (event instanceof Withdrawn w) balance -= w.cents();
    }
    return balance;
}
```

## When to use it

- Domains where history and audit are first-class, such as finance and logistics.
- Systems that need to rebuild views or answer time-based questions.

## When to avoid it

- Most CRUD applications.
- When the team has no experience with it and no pressing need for the history.

## Gains and costs

Gains:

- Complete audit trail.
- Can rebuild read models and test new projections on real history.
- Natural fit for event-driven integration.

Costs:

- Steep learning curve.
- Event schemas must evolve over years.
- Querying needs projections.
- Deleting personal data is difficult.

## Related topics

- [13. CQRS](../13-cqrs/README.md)
- [09. Event-Driven Architecture](../09-event-driven-architecture/README.md)
- [12. Outbox Pattern](../12-outbox-pattern/README.md)
- [20. Saga](../20-saga/README.md)

## Questions to check your understanding

1. How do you change the structure of an event that is already stored?
2. What would you do to satisfy a request to delete a user's personal data?

---

[Previous: Saga](../20-saga/README.md) | [Index](../../README.md) | [Next: Anti-Corruption Layer](../22-anti-corruption-layer/README.md)
