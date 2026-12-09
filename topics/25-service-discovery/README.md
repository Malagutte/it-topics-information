# 25. Service Discovery

Services find each other's current addresses at runtime.

## What it is

In dynamic environments, instances start, stop and move all the time, so their addresses change. Service discovery keeps a registry of available instances and lets callers look up where to send requests.

## The problem it solves

Hard-coded hosts and ports break the moment an instance is replaced or scaled. Manually maintained configuration cannot follow autoscaling.

## How it works

```mermaid
sequenceDiagram
    participant S as Service instance
    participant R as Registry
    participant C as Client
    S->>R: Register address
    S->>R: Heartbeat
    C->>R: Where is the orders service?
    R-->>C: Healthy addresses
    C->>S: Request
```

With client-side discovery, the client asks the registry and picks an instance itself, as with Eureka or Consul. With server-side discovery, the client calls a stable name and a load balancer or the platform chooses the instance. Registries use health checks to drop dead instances. On Kubernetes, a Service and its DNS name already provide this, so you rarely need a separate registry.

## When to use it

- Environments where instances change constantly.
- Services that need to find each other without fixed addresses.

## When to avoid it

- Static environments with a handful of fixed servers.
- Platforms that already provide it, where adding a registry duplicates work.

## Gains and costs

Gains:

- Elastic scaling without reconfiguration.
- Unhealthy instances are removed automatically.

Costs:

- The registry becomes critical infrastructure.
- Stale entries can send traffic to dead instances.
- Client-side discovery puts logic into every client.

## Related topics

- [08. API Gateway](../08-api-gateway/README.md)
- [24. Sidecar](../24-sidecar/README.md)
- [15. Circuit Breaker](../15-circuit-breaker/README.md)

## Questions to check your understanding

1. What happens to requests during the interval between an instance dying and the registry noticing?
2. Why is discovery less of a concern on Kubernetes?

---

[Previous: Sidecar](../24-sidecar/README.md) | [Index](../../README.md) | [Next: Sharding](../26-sharding/README.md)
