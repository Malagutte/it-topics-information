# 14. Read Replicas

Portuguese name: Réplicas de leitura

Copies of the primary database that serve read traffic.

## What it is

A read replica is a copy of the primary database kept up to date through replication. Writes go to the primary and reads can go to replicas, which spreads the load.

## The problem it solves

Many applications read far more than they write. A single database eventually saturates on reads long before writes become a problem.

## How it works

```mermaid
flowchart LR
    A["Application"] -->|"writes"| P[("Primary")]
    P -->|"replication"| R1[("Replica 1")]
    P -->|"replication"| R2[("Replica 2")]
    A -->|"reads"| R1
    A -->|"reads"| R2
```

Replication is usually asynchronous, so a replica can be a little behind the primary. This replication lag causes a classic bug: a user saves a change, the next request hits a replica, and the old value appears. Common fixes are reading from the primary for a short time after a write, or for the user who just wrote.

## When to use it

- Read-heavy workloads.
- Reports and analytics that should not slow down the main database.
- Extra availability if a replica can be promoted.

## When to avoid it

- When the bottleneck is writes.
- When every read must be fully up to date and the routing complexity is not worth it.

## Gains and costs

Gains:

- Scales reads with little change to the data model.
- Isolates heavy queries.

Costs:

- Replication lag and stale reads.
- Routing logic in the application or a proxy.
- Does not scale writes or storage.

## Related topics

- [17. Cache-Aside](../17-cache-aside/README.md)
- [13. CQRS](../13-cqrs/README.md)
- [26. Sharding](../26-sharding/README.md)
- [27. Replication vs Sharding](../27-replication-vs-sharding/README.md)

## Questions to check your understanding

1. How would you give a user read-your-writes consistency with replicas?
2. Why do replicas not help when the primary is write-bound?

---

[Previous: CQRS](../13-cqrs/README.md) | [Index](../../README.md) | [Next: Circuit Breaker](../15-circuit-breaker/README.md)
