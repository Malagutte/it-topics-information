# 23. Backend for Frontend

A dedicated backend for each kind of client.

## What it is

With backend for frontend (BFF), each client type, for example the web app and the mobile app, gets its own backend. That backend calls the underlying services, combines the data, and returns exactly what its client needs.

## The problem it solves

One general API serves everyone badly. Mobile wants small payloads and few round trips, web wants rich data, and a partner wants something else. Bending a single API to all of them produces compromises, and frontend teams wait on a shared backend team.

## How it works

```mermaid
flowchart LR
    W["Web app"] --> WB["Web BFF"]
    M["Mobile app"] --> MB["Mobile BFF"]
    WB --> S1["Orders service"]
    WB --> S2["Catalog service"]
    MB --> S1
    MB --> S2
```

Each BFF is usually owned by the same team as its frontend. It aggregates calls, trims fields, adapts formats and handles client-specific concerns such as session handling. It does not hold core business rules, which stay in the services.

## When to use it

- Several client types with clearly different needs.
- Frontend teams that want to move without waiting for a central API team.

## When to avoid it

- One client only.
- When a gateway with light aggregation is enough.

## Gains and costs

Gains:

- Payloads and flows fit each client.
- Team autonomy.
- Fewer round trips from the client.

Costs:

- Code duplication between BFFs.
- More services to deploy and monitor.

## Related topics

- [08. API Gateway](../08-api-gateway/README.md)
- [22. Anti-Corruption Layer](../22-anti-corruption-layer/README.md)
- [02. Client-Server](../02-client-server/README.md)

## Questions to check your understanding

1. How do you stop business logic from drifting into a BFF?
2. What is the difference between a BFF and an API gateway?

---

[Previous: Anti-Corruption Layer](../22-anti-corruption-layer/README.md) | [Index](../../README.md) | [Next: Sidecar](../24-sidecar/README.md)
