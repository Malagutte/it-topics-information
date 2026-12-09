# 02. Client-Server

Portuguese name: Cliente-servidor

A client asks, a server holds the data and the rules and answers.

## What it is

The system is split into two roles. The client starts the conversation and presents results to the user. The server owns the data and the business rules, waits for requests and replies. A browser talking to a web API is the everyday example.

## The problem it solves

If logic and data live on every user's device, you cannot update them, secure them or share them between users. Moving them to a central server gives one place to fix bugs, enforce permissions and keep data consistent.

## How it works

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant DB as Database
    C->>S: Request
    S->>DB: Query
    DB-->>S: Rows
    S-->>C: Response
```

The client knows how to talk to the server (a URL, a protocol, a contract) and nothing about how the server stores data. The server can change its internals freely as long as the contract holds. Many clients, such as web, mobile and partner integrations, can share one server.

## When to use it

- Almost any networked application.
- Systems where data must be shared or protected centrally.

## When to avoid it

- Fully offline tools, where a local-first design fits better.
- Peer-to-peer problems where no node should be special.

## Gains and costs

Gains:

- Central control of data, security and updates.
- Thin clients that are easy to ship on many platforms.

Costs:

- The server is a shared point of load and failure.
- Every interaction depends on the network, so latency and outages reach the user.

## Related topics

- [06. Request-Response](../06-request-response/README.md)
- [08. API Gateway](../08-api-gateway/README.md)
- [03. Layered Architecture](../03-layered-architecture/README.md)

## Questions to check your understanding

1. What belongs on the client and what must never be trusted from it?
2. How does a thick client (a lot of logic in the browser) change the server's role?

---

[Previous: Monolith](../01-monolith/README.md) | [Index](../../README.md) | [Next: Layered Architecture](../03-layered-architecture/README.md)
