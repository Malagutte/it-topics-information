# 08. API Gateway

A single entry point in front of the backend services.

## What it is

An API gateway receives all external traffic and routes it to the right internal service. It also handles cross-cutting concerns once, in one place: authentication, rate limiting, TLS termination, request logging and sometimes response aggregation.

## The problem it solves

With many services, clients would need to know every address, every auth scheme and every protocol. Each service would also have to repeat the same security and throttling code.

## How it works

```mermaid
flowchart LR
    W["Web client"] --> G["API Gateway"]
    M["Mobile client"] --> G
    G -->|"/orders"| O["Orders service"]
    G -->|"/payments"| P["Payments service"]
    G -->|"/catalog"| C["Catalog service"]
```

The gateway matches the path or host, checks the token, applies limits and forwards the call. It hides the internal topology, so services can move or be split without changing clients. Spring Cloud Gateway, Kong, NGINX and cloud-managed gateways all fill this role.

## When to use it

- Several services behind one public API.
- When you need uniform authentication, throttling and observability at the edge.

## When to avoid it

- A single application. A reverse proxy is enough.
- As a place for business logic. Once the gateway contains rules, it turns into a distributed monolith's bottleneck.

## Gains and costs

Gains:

- One place for edge concerns.
- Clients see a stable, simple surface.

Costs:

- Another hop and another component to run.
- Can become a bottleneck or a single point of failure if not made highly available.

## Related topics

- [23. Backend for Frontend](../23-backend-for-frontend/README.md)
- [25. Service Discovery](../25-service-discovery/README.md)
- [24. Sidecar](../24-sidecar/README.md)
- [02. Client-Server](../02-client-server/README.md)

## Questions to check your understanding

1. What is the difference between a gateway and a load balancer?
2. Which checks should be done at the gateway and which must still be done in each service?

---

[Previous: Modular Monolith](../07-modular-monolith/README.md) | [Index](../../README.md) | [Next: Event-Driven Architecture](../09-event-driven-architecture/README.md)
