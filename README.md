# IT Topics Information

**Read it as a website:** https://malagutte.github.io/it-topics-information/

Study notes on 29 software architecture and backend patterns. Each topic has its own README with an explanation, a diagram, an example where it helps, guidance on when to use or avoid it, and a few questions to test yourself.

The topics are listed in a sensible study order, from the basic shape of an application to distribution, data scaling and the judgement of when to use any of this.

## Topics

| # | Topic | In one line |
| --- | --- | --- |
| 01 | [Monolith](topics/01-monolith/README.md) | One application, one deployable unit, one database. |
| 02 | [Client-Server](topics/02-client-server/README.md) | A client asks, a server holds the data and the rules and answers. |
| 03 | [Layered Architecture](topics/03-layered-architecture/README.md) | Group code by technical responsibility and let each layer depend only on the one below. |
| 04 | [Vertical Slice](topics/04-vertical-slice/README.md) | Group code by feature instead of by technical layer. |
| 05 | [CRUD](topics/05-crud/README.md) | Create, Read, Update and Delete mapped directly to the data. |
| 06 | [Request-Response](topics/06-request-response/README.md) | The caller sends a request and waits for the answer. |
| 07 | [Modular Monolith](topics/07-modular-monolith/README.md) | One deployable, with strict boundaries between internal modules. |
| 08 | [API Gateway](topics/08-api-gateway/README.md) | A single entry point in front of the backend services. |
| 09 | [Event-Driven Architecture](topics/09-event-driven-architecture/README.md) | Components react to events that describe facts that already happened. |
| 10 | [Publish/Subscribe](topics/10-publish-subscribe/README.md) | A message sent to a topic is delivered to every subscriber. |
| 11 | [Point-to-Point Queues](topics/11-point-to-point-queues/README.md) | Each message is handled by exactly one consumer. |
| 12 | [Outbox Pattern](topics/12-outbox-pattern/README.md) | Write the event into the database in the same transaction as the data, then publish it from there. |
| 13 | [CQRS](topics/13-cqrs/README.md) | Use separate models for changing data and for reading it. |
| 14 | [Read Replicas](topics/14-read-replicas/README.md) | Copies of the primary database that serve read traffic. |
| 15 | [Circuit Breaker](topics/15-circuit-breaker/README.md) | Stop calling a failing dependency for a while so it can recover and your service stays healthy. |
| 16 | [Retry with Backoff](topics/16-retry-with-backoff/README.md) | Try again after a delay that grows, with some randomness. |
| 17 | [Cache-Aside](topics/17-cache-aside/README.md) | The application checks the cache first and loads from the database on a miss. |
| 18 | [Idempotency](topics/18-idempotency/README.md) | Doing the same operation twice has the same effect as doing it once. |
| 19 | [Strangler Fig](topics/19-strangler-fig/README.md) | Replace a legacy system piece by piece behind a routing layer. |
| 20 | [Saga](topics/20-saga/README.md) | A business transaction across services built from local transactions and compensations. |
| 21 | [Event Sourcing](topics/21-event-sourcing/README.md) | Store the sequence of events as the source of truth and derive state from it. |
| 22 | [Anti-Corruption Layer](topics/22-anti-corruption-layer/README.md) | A translation boundary that keeps an external or legacy model out of your domain. |
| 23 | [Backend for Frontend](topics/23-backend-for-frontend/README.md) | A dedicated backend for each kind of client. |
| 24 | [Sidecar](topics/24-sidecar/README.md) | A helper process deployed next to the main application. |
| 25 | [Service Discovery](topics/25-service-discovery/README.md) | Services find each other's current addresses at runtime. |
| 26 | [Sharding](topics/26-sharding/README.md) | Split data across several databases so that each holds a part. |
| 27 | [Replication vs Sharding](topics/27-replication-vs-sharding/README.md) | Replication copies the same data, sharding splits different data. |
| 28 | [When Not to Use a Pattern](topics/28-when-not-to-use-a-pattern/README.md) | Every pattern has a cost, so adopt one only to solve a problem you can name. |
| 29 | [Evolve Gradually](topics/29-evolve-gradually/README.md) | Start simple and change the architecture in small steps, driven by evidence. |

## How the repository is organised

```text
README.md                 this page (GitHub view)
topics/
  README.md               home page of the website
  01-monolith/README.md
  ...
  29-evolve-gradually/README.md
i18n/pt-BR/               Portuguese (Brazil) translations
docusaurus.config.ts      website configuration (Docusaurus)
```

Diagrams are written in [Mermaid](https://mermaid.js.org/) and render directly on GitHub. Code examples use Java and Spring Boot, with Resilience4j for resilience topics.

## Website

The notes are published with [Docusaurus](https://docusaurus.io/). Every push to `main` rebuilds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`.

To run it locally (Node.js 20 or newer):

```bash
npm install
npm start               # English
npm run start:pt        # Portuguese (Brazil)
npm run build           # full build of every language, checks for broken links
```

## Translations

English is the source language. A translated page lives at the same relative path under `i18n/<locale>/docusaurus-plugin-content-docs/current/`. For example, the Portuguese version of `topics/13-cqrs/README.md` is:

```text
i18n/pt-BR/docusaurus-plugin-content-docs/current/13-cqrs/README.md
```

A page that has not been translated yet is shown in English on the translated site, so translations can be added one topic at a time. Interface labels (navbar, footer, sidebar) are in the JSON files under `i18n/pt-BR/`.

To add another language, add its code to `i18n.locales` in `docusaurus.config.ts`, then run `npm run write-translations -- --locale <code>` and create the translated pages as above.

## Sources

The list of topics follows the chart "29 padrões por nível" by Lucas Albuquerque (devsmafia.com). The explanations are written for this repository. For deeper reading, these books cover most of the material:

- Designing Data-Intensive Applications, by Martin Kleppmann
- Enterprise Integration Patterns, by Gregor Hohpe and Bobby Woolf
- Microservices Patterns, by Chris Richardson
- Release It!, by Michael Nygard
- Building Microservices, by Sam Newman

## License

Released under the [MIT License](LICENSE).
