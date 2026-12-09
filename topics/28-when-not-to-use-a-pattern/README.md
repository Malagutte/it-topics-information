# 28. When Not to Use a Pattern

Portuguese name: Quando não usar um padrão

Every pattern has a cost, so adopt one only to solve a problem you can name.

## What it is

This topic is a discipline more than a pattern. Patterns are answers to specific problems, and each one brings its own complexity. If you cannot describe the problem it solves for you today, the pattern is a cost with no benefit.

## The problem it solves

Teams copy architectures from large companies, or choose technology to improve a CV. The result is Kafka for ten messages a minute, microservices for a team of three, CQRS for an admin form. The system becomes harder to change, and the real problems are still there.

## How it works

```mermaid
flowchart TD
    A["Is there a measured, real problem?"] -->|"No"| B["Keep the simple design"]
    A -->|"Yes"| C["Can a simpler change fix it: index, cache, config, query?"]
    C -->|"Yes"| D["Do that first"]
    C -->|"No"| E["Choose a pattern"]
    E --> F["Write down its cost and an exit plan"]
```

Questions to ask before adopting a pattern:

1. What concrete problem do we have now, and how do we know?
2. What is the simplest thing that could fix it?
3. Who will run it at three in the morning, and do they know how?
4. What does it cost in code, infrastructure and onboarding?
5. How do we back out if it does not work?

Warning signs: the justification starts with "we might need", a talk from a conference, or the name of a product instead of a problem. Record the decision and its reasons in a short architecture decision record so that it can be revisited.

## When to use it

- Before any significant architecture decision.

## When to avoid it

- Treating a list of patterns as a checklist to complete.

## Gains and costs

Gains:

- Simpler systems that are cheaper to change.
- Decisions grounded in evidence.

Costs:

- Sometimes you add a pattern later than would have been ideal. That is usually cheaper than adding it too early.

## Related topics

- [29. Evolve Gradually](../29-evolve-gradually/README.md)
- [01. Monolith](../01-monolith/README.md)
- [07. Modular Monolith](../07-modular-monolith/README.md)

## Questions to check your understanding

1. Which pattern in your current system would you remove if you could, and why was it added?
2. How would you explain a decision not to adopt microservices to a team that wants them?

---

[Previous: Replication vs Sharding](../27-replication-vs-sharding/README.md) | [Index](../../README.md) | [Next: Evolve Gradually](../29-evolve-gradually/README.md)
