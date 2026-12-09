# 26. Sharding

Split data across several databases so that each holds a part.

## What it is

Sharding partitions a dataset horizontally. Each shard is a separate database that holds a subset of the rows, chosen by a shard key such as the user ID. A router sends each request to the shard that owns its data.

## The problem it solves

A single database can run out of disk, memory or write capacity. Replicas help with reads but every write still goes to one primary. Sharding spreads writes and storage across machines.

## How it works

```mermaid
flowchart LR
    A["Application"] --> R["Shard router: hash of user_id"]
    R --> S1[("Shard 1")]
    R --> S2[("Shard 2")]
    R --> S3[("Shard 3")]
```

Common strategies are range sharding (ids 1 to 1M on shard 1), hash sharding (`hash(user_id) mod N`) and directory sharding, where a lookup table maps keys to shards. A bad key creates hot shards. Queries that span shards, joins across shards and cross-shard transactions are costly or unavailable. Simple modulo hashing makes adding shards painful because most keys move, which is why consistent hashing or a directory is often used. Exhaust easier options first: indexes, query tuning, caching, read replicas, partitioned tables and a bigger machine.

## Example

```java
int shardFor(long userId, int shardCount) {
    return Math.floorMod(Long.hashCode(userId), shardCount);
}
```

## When to use it

- Data or write volume that no single node can handle.
- Multi-tenant systems where each tenant fits naturally on a shard.

## When to avoid it

- Anything that a single well-tuned database plus replicas can serve.
- When most queries need data from many shards.

## Gains and costs

Gains:

- Scales writes and storage.
- Limits the impact of a failure to one shard.

Costs:

- Large complexity in queries, transactions and operations.
- Resharding is difficult.
- Risk of uneven load.

## Related topics

- [27. Replication vs Sharding](../27-replication-vs-sharding/README.md)
- [14. Read Replicas](../14-read-replicas/README.md)
- [13. CQRS](../13-cqrs/README.md)

## Questions to check your understanding

1. What makes a good shard key?
2. How would you run a report that needs data from every shard?

---

[Previous: Service Discovery](../25-service-discovery/README.md) | [Index](../../README.md) | [Next: Replication vs Sharding](../27-replication-vs-sharding/README.md)
