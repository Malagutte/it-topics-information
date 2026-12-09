# 15. Circuit Breaker

Stop calling a failing dependency for a while so it can recover and your service stays healthy.

## What it is

A circuit breaker wraps calls to a remote dependency and tracks their failures. When failures pass a threshold, the breaker opens and calls fail immediately, without touching the dependency. After a wait it lets a few trial calls through to check whether the dependency is back.

## The problem it solves

When a dependency is down or very slow, callers keep sending requests and waiting on them. Threads pile up, timeouts stack, and the failure spreads to services that were healthy.

## How it works

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Open: failure rate above threshold
    Open --> HalfOpen: wait duration elapsed
    HalfOpen --> Closed: trial calls succeed
    HalfOpen --> Open: a trial call fails
```

In the closed state, calls pass through and are counted. In the open state, calls fail fast or return a fallback such as cached data or a default. In the half-open state, a small number of calls test the dependency.

## Example

```java
@Service
class PaymentClient {

    @CircuitBreaker(name = "payments", fallbackMethod = "fallback")
    public PaymentResult charge(PaymentRequest request) {
        return restClient.post().uri("/charge").body(request).retrieve().body(PaymentResult.class);
    }

    private PaymentResult fallback(PaymentRequest request, Throwable cause) {
        return PaymentResult.pending();
    }
}
```

```yaml
resilience4j:
  circuitbreaker:
    instances:
      payments:
        slidingWindowSize: 20
        failureRateThreshold: 50
        waitDurationInOpenState: 30s
        permittedNumberOfCallsInHalfOpenState: 3
```

## When to use it

- Calls to remote services, databases and third-party APIs that can fail or slow down.
- Any place where a useful fallback exists.

## When to avoid it

- Local, in-process calls.
- When there is no sensible behaviour while open and failing fast would be worse than waiting.

## Gains and costs

Gains:

- Prevents cascading failures.
- Gives the dependency room to recover.
- Fails fast, which frees threads.

Costs:

- Thresholds need tuning and testing.
- Fallbacks can hide problems if nobody watches the breaker state.

## Related topics

- [16. Retry with Backoff](../16-retry-with-backoff/README.md)
- [06. Request-Response](../06-request-response/README.md)
- [24. Sidecar](../24-sidecar/README.md)

## Questions to check your understanding

1. Why can a retry without a circuit breaker make an outage worse?
2. What is a reasonable fallback for a recommendations service that is down?

---

[Previous: Read Replicas](../14-read-replicas/README.md) | [Index](../../README.md) | [Next: Retry with Backoff](../16-retry-with-backoff/README.md)
