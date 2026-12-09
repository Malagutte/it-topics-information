# 18. Idempotency

Portuguese name: Idempotência

Doing the same operation twice has the same effect as doing it once.

## What it is

An operation is idempotent when repeating it leaves the system in the same state as running it once. Setting a value to 5 is idempotent. Adding 5 to a value is not. In APIs, idempotency usually means the server recognises a repeated request and returns the original result instead of acting again.

## The problem it solves

Networks lose responses. A client that sends a payment and sees a timeout does not know whether the money moved. Retries, redelivered messages and double clicks all produce duplicates. Without idempotency, each one can charge a customer twice.

## How it works

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant K as Key store
    C->>S: POST /payments, Idempotency-Key abc
    S->>K: Key abc seen?
    K-->>S: no
    S->>S: Process payment
    S->>K: Save abc with result
    S-->>C: 201 Created
    C->>S: Retry with Idempotency-Key abc
    S->>K: Key abc seen?
    K-->>S: yes, stored result
    S-->>C: 201 Created, same result
```

The client generates a unique key per logical operation and sends it, often as an `Idempotency-Key` header. The server stores the key together with the outcome, protected by a unique constraint. A repeat with the same key returns the stored outcome. A repeat that arrives while the first is still running should get a conflict response or wait. Message consumers can do the same with a message ID table, or make the operation naturally idempotent with upserts and absolute values. By the HTTP specification, GET, PUT and DELETE are meant to be idempotent, while POST is not.

## Example

```sql
CREATE TABLE idempotency_keys (
    key         VARCHAR(100) PRIMARY KEY,
    status      VARCHAR(20)  NOT NULL,   -- IN_PROGRESS, DONE
    response    JSONB,
    created_at  TIMESTAMP    NOT NULL DEFAULT now()
);
```

```java
@PostMapping("/payments")
ResponseEntity<PaymentResponse> pay(@RequestHeader("Idempotency-Key") String key,
                                    @RequestBody PaymentRequest request) {
    return idempotency.execute(key, () -> paymentService.charge(request));
}
```

`execute` inserts the key as `IN_PROGRESS`. If the insert fails on the unique constraint, it loads the existing row and returns the saved response, or a 409 if the first call is still running.

## When to use it

- Payments, orders and anything that moves money or stock.
- Every message consumer and every retried call.

## When to avoid it

- Pure reads, which are already safe to repeat.

## Gains and costs

Gains:

- Retries and redeliveries become safe.
- Fewer support cases caused by duplicates.

Costs:

- Extra storage and logic.
- Keys need an expiry policy.
- Concurrent duplicates need careful handling.

## Related topics

- [16. Retry with Backoff](../16-retry-with-backoff/README.md)
- [12. Outbox Pattern](../12-outbox-pattern/README.md)
- [11. Point-to-Point Queues](../11-point-to-point-queues/README.md)
- [20. Saga](../20-saga/README.md)

## Questions to check your understanding

1. How long should you keep idempotency keys, and what decides it?
2. How would you make a consumer idempotent if the message has no natural ID?

---

[Previous: Cache-Aside](../17-cache-aside/README.md) | [Index](../../README.md) | [Next: Strangler Fig](../19-strangler-fig/README.md)
