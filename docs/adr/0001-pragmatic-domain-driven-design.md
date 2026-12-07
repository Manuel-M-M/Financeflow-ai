# ADR 0001: Pragmatic Domain-Driven Design

- Status: Accepted by the project owner; repository integration pending review
- Date: 2026-12-07
- Scope: Issue #5, engineering foundation and subsequent implementation

## Context

FinanceFlow AI needs deterministic financial rules that remain trustworthy as
the user interface, statement formats, storage, and future AI integrations
evolve. The approved MVP is local-first, with React and IndexedDB, but neither
technology should define financial semantics. M0 currently needs only a runnable
web foundation; the financial model will emerge from real use cases in M2.

## Decision

Adopt pragmatic DDD with four conceptual responsibilities:

| Responsibility | Purpose                                                                                   | Dependency direction                                                                                        |
| -------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Presentation   | React components, interaction, visual state, and locale formatting.                       | Calls application use cases; does not implement financial rules.                                            |
| Application    | Coordinates use cases, validation flow, and transaction boundaries.                       | Depends on the domain and necessary ports defined at the consuming boundary.                                |
| Domain         | Entities, Value Objects, invariants, and domain services justified by financial behavior. | Independent TypeScript; no React, IndexedDB, bank-parser, or AI-provider imports.                           |
| Infrastructure | Persistence, bank-format adapters, and later external integrations.                       | Implements required ports and translates external representations into validated application/domain inputs. |

Dependencies point inward toward business rules. A composition boundary connects
concrete adapters to their consumers; the domain never locates adapters or
imports the composition code. A frontend composition entry may reference
infrastructure when an implemented use case needs it.

Create ports and adapters only when a concrete use case requires an external
capability. Define contracts in the layer that needs the capability. Domain
services express business behavior; they are not storage or provider wrappers.
Financial decisions remain deterministic even when future AI proposes actions.

In M2, identify entities, Value Objects, invariants, and domain services from
approved scenarios and acceptance criteria. Choose aggregates and transactional
boundaries from consistency requirements rather than a generic CRUD template.

## Consequences

- Financial rules can be tested without React, a browser database, bank files,
  or model providers. Infrastructure and UI need their own focused tests.
- Bank formats and stored records are external representations; adapters must
  validate and translate them rather than letting them define domain objects.
- Application use cases own workflow coordination; React components and adapters
  must not accumulate financial business rules.
- Boundaries add mapping and composition work when integrations appear. Introduce
  that work only where it protects an actual responsibility.
- Review dependencies as code grows. Add automated boundary checks when concrete
  modules exist; M0 establishes no automated architecture-conformance claim.

## Limits and alternatives

M0 creates no domain entities, ports, repositories, empty layer directories, or
shared packages. Only presentation and tooling are implemented in Issue #5.
Logical separation does not require one package per layer; split modules when
real responsibilities justify it.

A UI-centric model would couple financial correctness to framework changes.
A complete enterprise architecture scaffold would impose abstractions before
their use cases are known. Both are rejected in favor of incremental boundaries.

CQRS, event sourcing, microservices, generic repository frameworks, and dependency
injection containers are outside this decision and are not defaults. Any future
exception requires demonstrated need and a separate reviewed decision.

Engineering-agent coordination is distinct from this application architecture.
The product copilot remains a separate M4 concern with validated tools, privacy
controls, and human-approved mutations; this ADR does not implement it.
