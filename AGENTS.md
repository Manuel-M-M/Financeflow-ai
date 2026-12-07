# Repository guidance

## Context and scope

Read `README.md`, `docs/product-vision.md`, `docs/mvp-scope.md`, and
`docs/roadmap.md` before changing behavior. Follow
`docs/adr/0001-pragmatic-domain-driven-design.md` for architecture. Preserve the
approved scope; ask before changing product decisions. Implement only the
approved Issue. The owner creates GitHub Issues manually.

## Architecture and code

- Use pragmatic DDD: presentation, application, domain, and infrastructure are
  conceptual responsibilities, not mandatory packages or empty directories.
- Keep financial rules deterministic and independent of React, IndexedDB, bank
  parsers, and AI providers. Dependencies point toward business rules.
- Application code coordinates use cases; presentation handles interaction and
  formatting; infrastructure translates external formats and implements needed
  ports. Define ports at their consuming boundary only for concrete use cases.
- Model entities, Value Objects, invariants, and domain services from real use
  cases in M2. Do not invent interfaces, generic repositories, or shared packages.
- Avoid CQRS, event sourcing, microservices, and speculative infrastructure.
  Record meaningful architecture changes in an ADR before implementation.
- Use strict TypeScript, explicit errors, accessible semantic HTML, and small
  modules. Test observable behavior and invariants, not implementation details.
- Communicate with the owner in Spanish. Write code, comments, documentation,
  Issues, PRs, and commit messages in English.

## Privacy and AI

- Never access personal financial documents, including outside this repository
  or in ignored paths. Only the owner verifies real bank statements privately.
- Fixtures and public demonstrations must be generated from scratch. Never use
  real, anonymized, or statement-derived financial data. Do not log sensitive
  payloads or introduce credentials, tokens, private keys, or personal data.
- Do not add analytics, external financial-data transmission, paid services, or
  provider integrations without an approved task and explicit authorization.
- Codex assists engineering; the product copilot is a separate M4 capability.
  AI output requires verification. Do not create Skills or subagents for this
  foundation. Later coordination needs a concrete reason and comparative evidence.

## Validation

Use Node from `.node-version`, the npm version in `package.json`, and the single
root `package-lock.json`. Run commands from the root (use `npm.cmd` on Windows if
PowerShell blocks `npm.ps1`):

```text
npm ci
npm run lint
npm run typecheck
npm run format:check
npm test
npm run build
```

For UI changes, also check `npm run dev` and `npm run preview`, responsive layout,
and applicable keyboard/accessibility behavior. Keep the three historical
planning documents out of bulk formatting; review formatting separately when
editing them. Report actual results, unperformed checks, and limitations. Local
success does not establish that GitHub Actions passed.

## Git and human review

- Check Git status before work. Stop on unexpected changes or risk of data loss.
- Never implement directly on `main`. Work in a focused Issue-linked branch,
  such as `chore/5-web-foundation`; preserve other local work and branches.
- Follow Issue → Branch → Implementation → Tests → Pull Request → Review → CI →
  Merge, including local review before publication. Use Conventional Commits.
- Obtain explicit human approval before commits, pushes, PR creation, merges,
  publishing, or remote configuration changes. Do not create Issues automatically.
- Present the diff and acceptance evidence before requesting approval. Record
  AI contributions, validation, human review status, and unresolved limitations
  in the PR; never publish private conversation transcripts. Self-review is not
  independent review. Do not claim approval or CI evidence that does not exist.
