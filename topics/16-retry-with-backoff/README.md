# 16. Retry with Backoff

Portuguese name: Retry com backoff

Try again after a delay that grows, with some randomness.

## What it is

Retry with backoff repeats a failed call a limited number of times. The wait between attempts increases, typically exponentially, and a random jitter is added so many clients do not retry at the same moment.

## The problem it solves

Many failures are brief: a timeout, a restarting pod, a 503 during a deploy. A single retry often succeeds. Retrying immediately and repeatedly, however, hammers a service that is already struggling.

## How it works

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Service
    C->>S: Attempt 1
    S-->>C: 503
    Note over C: wait about 1s plus jitter
    C->>S: Attempt 2
    S-->>C: 503
    Note over C: wait about 2s plus jitter
    C->>S: Attempt 3
    S-->>C: 200 OK
```

A common formula is `delay = random(0, min(cap, base * 2^attempt))`, known as full jitter. Retry only errors that can be transient: timeouts, connection errors, 429 and 503. Never retry a 400 or a 404. Always set a maximum number of attempts, and make sure the operation is idempotent. If every layer in a call chain retries three times, one request can turn into twenty-seven.

## Example

```yaml
resilience4j:
  retry:
    instances:
      inventory:
        maxAttempts: 4
        waitDuration: 500ms
        enableExponentialBackoff: true
        exponentialBackoffMultiplier: 2
        enableRandomizedWait: true
        randomizedWaitFactor: 0.5
```

```java
@Retry(name = "inventory")
public StockLevel stockFor(String sku) {
    return inventoryClient.get(sku);
}
```

## When to use it

- Calls over a network where errors are often temporary.
- Message consumers that depend on external systems.

## When to avoid it

- Non-idempotent operations without protection.
- Permanent errors such as validation failures.
- Deep call chains where every layer retries.

## Gains and costs

Gains:

- Hides short glitches from users.
- Backoff and jitter protect the failing service.

Costs:

- Higher latency on failures.
- Can amplify load during outages.
- Needs idempotency to be safe.

## Related topics

- [15. Circuit Breaker](../15-circuit-breaker/README.md)
- [18. Idempotency](../18-idempotency/README.md)
- [11. Point-to-Point Queues](../11-point-to-point-queues/README.md)
- [06. Request-Response](../06-request-response/README.md)

## Questions to check your understanding

1. Why is jitter important when thousands of clients fail at the same time?
2. Which errors from an HTTP API would you never retry?

---

[Previous: Circuit Breaker](../15-circuit-breaker/README.md) | [Index](../../README.md) | [Next: Cache-Aside](../17-cache-aside/README.md)
