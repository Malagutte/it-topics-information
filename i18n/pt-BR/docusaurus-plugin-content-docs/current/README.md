---
sidebar_position: 0
sidebar_label: Introdução
slug: /
---

# IT Topics Information

Notas de estudo sobre 29 padrões de arquitetura de software e de backend. Cada tópico tem uma página própria com uma explicação, um diagrama, um exemplo quando ajuda, orientações sobre quando usar ou evitar o padrão e algumas perguntas para você se testar.

Os tópicos seguem uma ordem de estudo: da forma básica de uma aplicação à distribuição, à escala dos dados e ao critério de quando usar cada coisa.

:::note Tradução em andamento

Esta página já está em português. Os tópicos que ainda não foram traduzidos aparecem em inglês.

:::

## Tópicos

| # | Tópico | Em uma linha |
| --- | --- | --- |
| 01 | [Monolith](01-monolith/README.md) | Uma aplicação, uma unidade de deploy, um banco de dados. |
| 02 | [Client-Server](02-client-server/README.md) | O cliente pergunta; o servidor guarda os dados e as regras e responde. |
| 03 | [Layered Architecture](03-layered-architecture/README.md) | Agrupe o código por responsabilidade técnica e deixe cada camada depender só da camada de baixo. |
| 04 | [Vertical Slice](04-vertical-slice/README.md) | Agrupe o código por funcionalidade, e não por camada técnica. |
| 05 | [CRUD](05-crud/README.md) | Criar, ler, atualizar e excluir, mapeados diretamente para os dados. |
| 06 | [Request-Response](06-request-response/README.md) | Quem chama envia uma requisição e espera a resposta. |
| 07 | [Modular Monolith](07-modular-monolith/README.md) | Uma única unidade de deploy, com fronteiras rígidas entre os módulos internos. |
| 08 | [API Gateway](08-api-gateway/README.md) | Um ponto de entrada único na frente dos serviços de backend. |
| 09 | [Event-Driven Architecture](09-event-driven-architecture/README.md) | Os componentes reagem a eventos que descrevem fatos que já aconteceram. |
| 10 | [Publish/Subscribe](10-publish-subscribe/README.md) | Uma mensagem enviada a um tópico é entregue a todos os assinantes. |
| 11 | [Point-to-Point Queues](11-point-to-point-queues/README.md) | Cada mensagem é processada por exatamente um consumidor. |
| 12 | [Outbox Pattern](12-outbox-pattern/README.md) | Grave o evento no banco na mesma transação dos dados e publique-o a partir dali. |
| 13 | [CQRS](13-cqrs/README.md) | Use modelos separados para alterar os dados e para lê-los. |
| 14 | [Read Replicas](14-read-replicas/README.md) | Cópias do banco principal que atendem o tráfego de leitura. |
| 15 | [Circuit Breaker](15-circuit-breaker/README.md) | Pare de chamar uma dependência com falha por um tempo, para que ela se recupere e o seu serviço continue saudável. |
| 16 | [Retry with Backoff](16-retry-with-backoff/README.md) | Tente de novo depois de um intervalo que cresce, com um pouco de aleatoriedade. |
| 17 | [Cache-Aside](17-cache-aside/README.md) | A aplicação consulta o cache primeiro e carrega do banco quando não encontra. |
| 18 | [Idempotency](18-idempotency/README.md) | Fazer a mesma operação duas vezes tem o mesmo efeito que fazê-la uma vez. |
| 19 | [Strangler Fig](19-strangler-fig/README.md) | Substitua um sistema legado aos poucos, por trás de uma camada de roteamento. |
| 20 | [Saga](20-saga/README.md) | Uma transação de negócio entre serviços, feita de transações locais e compensações. |
| 21 | [Event Sourcing](21-event-sourcing/README.md) | Guarde a sequência de eventos como fonte da verdade e derive o estado a partir dela. |
| 22 | [Anti-Corruption Layer](22-anti-corruption-layer/README.md) | Uma fronteira de tradução que mantém um modelo externo ou legado fora do seu domínio. |
| 23 | [Backend for Frontend](23-backend-for-frontend/README.md) | Um backend dedicado para cada tipo de cliente. |
| 24 | [Sidecar](24-sidecar/README.md) | Um processo auxiliar implantado ao lado da aplicação principal. |
| 25 | [Service Discovery](25-service-discovery/README.md) | Os serviços descobrem os endereços atuais uns dos outros em tempo de execução. |
| 26 | [Sharding](26-sharding/README.md) | Divida os dados entre vários bancos, de modo que cada um guarde uma parte. |
| 27 | [Replication vs Sharding](27-replication-vs-sharding/README.md) | Replicação copia os mesmos dados; sharding divide dados diferentes. |
| 28 | [When Not to Use a Pattern](28-when-not-to-use-a-pattern/README.md) | Todo padrão tem um custo; adote um só para resolver um problema que você consegue nomear. |
| 29 | [Evolve Gradually](29-evolve-gradually/README.md) | Comece simples e mude a arquitetura em passos pequenos, guiados por evidências. |

## Sobre as notas

Os diagramas são escritos em [Mermaid](https://mermaid.js.org/) e aparecem tanto no site quanto no GitHub. Os exemplos de código usam Java e Spring Boot, com Resilience4j nos tópicos de resiliência.

## Fontes

A lista de tópicos segue o quadro "29 padrões por nível", de Lucas Albuquerque (devsmafia.com). As explicações foram escritas para este repositório. Para se aprofundar, estes livros cobrem a maior parte do conteúdo:

- Designing Data-Intensive Applications, de Martin Kleppmann
- Enterprise Integration Patterns, de Gregor Hohpe e Bobby Woolf
- Microservices Patterns, de Chris Richardson
- Release It!, de Michael Nygard
- Building Microservices, de Sam Newman

## Licença

Publicado sob a [Licença MIT](https://github.com/malagutte/it-topics-information/blob/main/LICENSE).
