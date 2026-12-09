# 03. Layered Architecture

Portuguese name: Arquitetura em camadas

Group code by technical responsibility and let each layer depend only on the one below.

## What it is

The application is organised in horizontal layers, typically presentation, application or service, domain, and persistence. A request goes down through the layers and the answer comes back up. A layer may call the one directly below it and must not reach upwards.

## The problem it solves

Without any structure, HTTP handling, business rules and SQL end up in the same method. That code is hard to test and hard to change. Layers give every kind of code a predictable home.

## How it works

```mermaid
flowchart TB
    P["Presentation: controllers, DTOs"] --> S["Service: use cases, transactions"]
    S --> D["Domain: entities, rules"]
    S --> R["Persistence: repositories"]
    R --> DB[("Database")]
```

The controller translates HTTP into a call, the service coordinates the use case and opens the transaction, the domain holds the rules, and the repository talks to the database. Each layer can be tested by replacing the one under it with a fake.

## Example

```java
@RestController
class OrderController {
    private final OrderService service;

    OrderController(OrderService service) { this.service = service; }

    @GetMapping("/orders/{id}")
    OrderResponse get(@PathVariable long id) {
        return OrderResponse.from(service.findById(id));
    }
}

@Service
class OrderService {
    private final OrderRepository repository;

    OrderService(OrderRepository repository) { this.repository = repository; }

    Order findById(long id) {
        return repository.findById(id).orElseThrow(() -> new OrderNotFoundException(id));
    }
}

interface OrderRepository extends JpaRepository<Order, Long> {}
```

## When to use it

- Business applications with a familiar shape and a team that knows the style.
- Codebases where testability and clear responsibilities matter more than feature isolation.

## When to avoid it

- When most layers only forward calls to the next one.
- When every feature change touches all layers and the diff always spans the whole tree.

## Gains and costs

Gains:

- Easy to learn and widely understood.
- Layers can be tested and swapped independently.

Costs:

- A single feature is scattered over several folders.
- Layers tend to become pass-through code.
- The domain can shrink into plain data holders while services hold all the logic.

## Related topics

- [04. Vertical Slice](../04-vertical-slice/README.md)
- [01. Monolith](../01-monolith/README.md)
- [07. Modular Monolith](../07-modular-monolith/README.md)

## Questions to check your understanding

1. What is the difference between a closed layer and an open layer?
2. Why do many teams end up with an anemic domain model in this style?

---

[Previous: Client-Server](../02-client-server/README.md) | [Index](../../README.md) | [Next: Vertical Slice](../04-vertical-slice/README.md)
