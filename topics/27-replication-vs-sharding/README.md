# 27. Replication vs Sharding

Portuguese name: Replicação vs sharding

Replication copies the same data, sharding splits different data.

## What it is

These two techniques are often confused because both use multiple nodes. Replication keeps identical copies of the data on several nodes. Sharding divides the dataset so each node holds only a part.

## The problem it solves

Picking the wrong one solves the wrong problem. Adding replicas will not fix a write bottleneck, and sharding will not fix availability by itself.

## How it works

```mermaid
flowchart TB
    subgraph REP["Replication: same data everywhere"]
        P[("Primary: A B C")] --> R1[("Replica: A B C")]
        P --> R2[("Replica: A B C")]
    end
    subgraph SHD["Sharding: different data on each node"]
        S1[("Shard 1: A")]
        S2[("Shard 2: B")]
        S3[("Shard 3: C")]
    end
```

The table summarises the differences.

| Question | Replication | Sharding |
| --- | --- | --- |
| What does each node hold? | All the data | A subset of the data |
| Scales reads? | Yes | Yes, by spreading them |
| Scales writes? | No, if single primary | Yes |
| Scales total data size? | No | Yes |
| Survives a node loss? | Yes | Only for the other shards, unless each shard is replicated |
| Main cost | Replication lag | Cross-shard queries and resharding |

Production systems often combine them. The data is sharded, and each shard has its own replicas.

## When to use it

- Replication for availability and read scale.
- Sharding when write rate or data volume exceeds a single node.

## When to avoid it

- Using sharding to solve a read problem that replicas or a cache can fix.

## Gains and costs

Gains:

- Choosing correctly avoids expensive redesigns.

Costs:

- Combining both adds the complexity of each.

## Related topics

- [14. Read Replicas](../14-read-replicas/README.md)
- [26. Sharding](../26-sharding/README.md)
- [17. Cache-Aside](../17-cache-aside/README.md)

## Questions to check your understanding

1. Your database is at 90 percent write capacity. Which technique helps and which does not?
2. How would you design a system that needs both high availability and large data volume?

---

[Previous: Sharding](../26-sharding/README.md) | [Index](../../README.md) | [Next: When Not to Use a Pattern](../28-when-not-to-use-a-pattern/README.md)
