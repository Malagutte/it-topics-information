# 05. CRUD

Create, Read, Update and Delete mapped directly to the data.

## What it is

CRUD exposes the four basic operations on a resource. Over HTTP they usually map to POST, GET, PUT or PATCH, and DELETE. The model of the API mirrors the model of the table.

## The problem it solves

A lot of software is data entry and lookup: admin panels, catalogues, settings. For those, modelling anything richer is wasted effort.

## How it works

```mermaid
flowchart LR
    C["Client"] -->|"POST /products"| A["Create"]
    C -->|"GET /products/1"| B["Read"]
    C -->|"PUT /products/1"| U["Update"]
    C -->|"DELETE /products/1"| X["Delete"]
    A --> DB[("Table: products")]
    B --> DB
    U --> DB
    X --> DB
```

## Example

```java
@RestController
@RequestMapping("/products")
class ProductController {
    private final ProductRepository repo;

    ProductController(ProductRepository repo) { this.repo = repo; }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Product create(@RequestBody Product product) { return repo.save(product); }

    @GetMapping("/{id}")
    Product read(@PathVariable long id) {
        return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PutMapping("/{id}")
    Product update(@PathVariable long id, @RequestBody Product product) {
        product.setId(id);
        return repo.save(product);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@PathVariable long id) { repo.deleteById(id); }
}
```

## When to use it

- Admin screens, catalogues, reference data.
- Prototypes and internal tools.

## When to avoid it

- When an update carries business meaning. Approving an order is not the same as setting `status = APPROVED`, and a generic PUT hides the rules.
- When different actors need different views of the same data.

## Gains and costs

Gains:

- Very little code and a model everyone understands.
- Plenty of tooling generates it.

Costs:

- Business rules leak into clients that decide which fields to send.
- Hard to audit why something changed.

## Related topics

- [06. Request-Response](../06-request-response/README.md)
- [13. CQRS](../13-cqrs/README.md)
- [03. Layered Architecture](../03-layered-architecture/README.md)

## Questions to check your understanding

1. Why can a PUT that overwrites an entire record be dangerous with concurrent users?
2. How do you notice that a CRUD API needs commands instead?

---

[Previous: Vertical Slice](../04-vertical-slice/README.md) | [Index](../../README.md) | [Next: Request-Response](../06-request-response/README.md)
