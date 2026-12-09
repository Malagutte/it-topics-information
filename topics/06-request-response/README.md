# 06. Request-Response

The caller sends a request and waits for the answer.

## What it is

This is the default interaction style on the web. One side sends a request and blocks until it receives a response or a timeout. HTTP, gRPC unary calls and plain method calls all follow it.

## The problem it solves

Many operations need an answer right now: show me this page, is this card valid, what is the price. The caller cannot continue without the result.

## How it works

```mermaid
sequenceDiagram
    participant C as Caller
    participant S as Service
    C->>S: Request
    Note over C: Waiting, with a timeout
    S-->>C: Response or error
```

The caller must set a timeout, otherwise a slow service can hold its threads forever. The response carries either data or a clear error, so the caller can decide what to do. The pattern gives the caller an immediate result, which is why it is hard to replace for user-facing reads.

## When to use it

- Queries and commands where the user waits for the outcome.
- Simple integrations between two systems.

## When to avoid it

- Long-running work. Return an acknowledgement and process it asynchronously.
- Fan-out where one fact must reach many consumers.

## Gains and costs

Gains:

- Simple mental model and simple debugging.
- Errors are visible immediately to the caller.

Costs:

- Both sides must be up at the same time.
- A slow dependency slows its callers, and failures can cascade through a chain of calls.

## Related topics

- [15. Circuit Breaker](../15-circuit-breaker/README.md)
- [16. Retry with Backoff](../16-retry-with-backoff/README.md)
- [18. Idempotency](../18-idempotency/README.md)
- [09. Event-Driven Architecture](../09-event-driven-architecture/README.md)

## Questions to check your understanding

1. What happens to a service when a dependency answers in 30 seconds instead of 30 milliseconds?
2. Which operations in your system could answer 202 Accepted instead of waiting?

---

[Previous: CRUD](../05-crud/README.md) | [Index](../../README.md) | [Next: Modular Monolith](../07-modular-monolith/README.md)
