# 24. Sidecar

A helper process deployed next to the main application.

## What it is

A sidecar is a second process or container that runs beside your application, in the same pod or host, sharing its lifecycle. It provides supporting capabilities such as proxying traffic, collecting logs, handling mutual TLS or fetching configuration.

## The problem it solves

Cross-cutting features like retries, encryption and metrics would otherwise be rewritten in every service, in every language. Putting them in a library ties each service to one language and one upgrade path.

## How it works

```mermaid
flowchart LR
    subgraph PA["Pod A"]
        A["App A"] <--> SA["Sidecar proxy"]
    end
    subgraph PB["Pod B"]
        SB["Sidecar proxy"] <--> B["App B"]
    end
    SA -->|"mTLS"| SB
```

The application talks to localhost and the sidecar handles the network concerns. Service meshes such as Istio and Linkerd inject a proxy such as Envoy as a sidecar into every pod, giving all services the same retries, timeouts, encryption and telemetry without code changes.

## When to use it

- Many services in several languages that need uniform networking behaviour.
- Log shipping, certificate rotation and similar infrastructure tasks.

## When to avoid it

- Small systems where the extra component costs more than the shared code.
- Where memory and CPU are very tight.

## Gains and costs

Gains:

- Language independent.
- Reused, centrally managed capabilities.
- Application code stays focused.

Costs:

- Resource overhead per instance.
- An extra hop adds latency.
- More moving parts to upgrade and debug.

## Related topics

- [08. API Gateway](../08-api-gateway/README.md)
- [25. Service Discovery](../25-service-discovery/README.md)
- [15. Circuit Breaker](../15-circuit-breaker/README.md)

## Questions to check your understanding

1. What changes in your deployment when every pod has two containers?
2. When is a shared library a better answer than a sidecar?

---

[Previous: Backend for Frontend](../23-backend-for-frontend/README.md) | [Index](../../README.md) | [Next: Service Discovery](../25-service-discovery/README.md)
