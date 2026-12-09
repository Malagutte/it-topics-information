# 17. Cache-Aside

The application checks the cache first and loads from the database on a miss.

## What it is

In cache-aside, also called lazy loading, the application owns the caching logic. It reads from the cache. On a miss it reads from the database, stores the result in the cache with an expiry, and returns it. On a write it updates the database and removes or updates the cached entry.

## The problem it solves

Reading the same data repeatedly from a database is slow and costly. A cache in front of it serves hot data in microseconds and takes load off the database.

## How it works

```mermaid
sequenceDiagram
    participant A as Application
    participant C as Cache
    participant DB as Database
    A->>C: GET product:42
    C-->>A: miss
    A->>DB: SELECT product 42
    DB-->>A: row
    A->>C: SET product:42 with TTL
    A-->>A: return value
```

Only data that is actually requested ends up in the cache, which keeps it small. The hard part is staleness. A time-to-live bounds how old data can get, and explicit invalidation on writes keeps it fresher. Two known traps are the cache stampede, where many requests miss at once on a popular key and all hit the database, and caching `null` results incorrectly.

## Example

```java
@Service
class ProductService {

    @Cacheable(value = "products", key = "#id")
    public Product find(long id) {
        return repository.findById(id).orElseThrow();
    }

    @CacheEvict(value = "products", key = "#product.id")
    public Product update(Product product) {
        return repository.save(product);
    }
}
```

Spring needs `@EnableCaching` and a cache provider such as Redis or Caffeine.

## When to use it

- Read-heavy data that changes rarely.
- Expensive queries or computed results.

## When to avoid it

- Data that must always be exact, such as account balances shown for a payment decision.
- Data with very low reuse, where the cache would only add overhead.

## Gains and costs

Gains:

- Large drop in latency and database load.
- Cache failure falls back to the database.

Costs:

- Stale data and invalidation bugs.
- First request after a miss is slower.
- Another system to run.

## Related topics

- [14. Read Replicas](../14-read-replicas/README.md)
- [13. CQRS](../13-cqrs/README.md)
- [18. Idempotency](../18-idempotency/README.md)

## Questions to check your understanding

1. What is a cache stampede and how can you reduce it?
2. Why is invalidation on write usually safer than updating the cache on write?

---

[Previous: Retry with Backoff](../16-retry-with-backoff/README.md) | [Index](../../README.md) | [Next: Idempotency](../18-idempotency/README.md)
