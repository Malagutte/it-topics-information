# 22. Anti-Corruption Layer

A translation boundary that keeps an external or legacy model out of your domain.

## What it is

An anti-corruption layer sits between your system and another one, such as a legacy platform or a third-party API. It translates the foreign concepts, names and data formats into your own model, and back. The rest of your code never sees the foreign model.

## The problem it solves

Integrating directly with a messy model spreads it. Soon your code uses its odd field names, status codes and rules, and a change on their side breaks yours everywhere.

## How it works

```mermaid
flowchart LR
    D["Your domain model"] --> P["Port: CustomerGateway"]
    P --> A["Adapter and translator"]
    A --> L["Legacy CRM or external API"]
```

Your domain defines an interface in its own terms. An adapter implements it by calling the other system and mapping the result. If the external model changes, or you replace the system, only the adapter changes.

## Example

```java
// Domain side
interface CustomerGateway {
    Customer findById(CustomerId id);
}

// Adapter side
class LegacyCrmCustomerGateway implements CustomerGateway {
    private final LegacyCrmClient client;

    LegacyCrmCustomerGateway(LegacyCrmClient client) { this.client = client; }

    @Override
    public Customer findById(CustomerId id) {
        LegacyCustomerDto dto = client.getCust(id.value());
        return new Customer(
            id,
            dto.getFullNm(),
            "A".equals(dto.getStsCd()) ? CustomerStatus.ACTIVE : CustomerStatus.INACTIVE);
    }
}
```

## When to use it

- Migrations, where new code must talk to an old model.
- Integrations with third parties whose model you do not control.

## When to avoid it

- When the other system's model is clean and stable and matches your own.
- Tiny integrations where a mapper adds nothing.

## Gains and costs

Gains:

- Protects the domain model.
- Makes the external system replaceable.
- Localises the impact of external changes.

Costs:

- Extra code and mapping to maintain.
- Another place for bugs if translations are wrong.

## Related topics

- [19. Strangler Fig](../19-strangler-fig/README.md)
- [08. API Gateway](../08-api-gateway/README.md)
- [23. Backend for Frontend](../23-backend-for-frontend/README.md)

## Questions to check your understanding

1. How is an anti-corruption layer different from a simple DTO mapper?
2. Where should the layer live when several services integrate with the same legacy system?

---

[Previous: Event Sourcing](../21-event-sourcing/README.md) | [Index](../../README.md) | [Next: Backend for Frontend](../23-backend-for-frontend/README.md)
