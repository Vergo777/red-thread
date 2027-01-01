# ADR 0001 — Static editorial site and pinned data

Proposed on 1 January 2027 and adopted for the owner-approved Phase 1 slice. The full pilot ingestion decision remains subject to its Phase 2 verification.

## Decision

Use Astro static output, TypeScript, semantic HTML and custom CSS for the editorial pages. Build against reviewed local data with a versioned contract. Start with a narrative built at compile time, native anchors, an evidence disclosure and static chart/table. Add small vanilla TypeScript enhancements only when an interaction needs state. Build the two-track chart with CSS and semantic HTML where practical, and use SVG for precise data and decorative linework.

Use Python for reusable source adapters after the first slice. Use local files and standard-library CSV/JSON for the first adapters. Validate normalization, references and calculations before export. Keep Phase 1 fixture-based and offline. Phase 2 pins OpenFootball text at an immutable commit and F1DB at a tagged release with a locally verified checksum. Check F1DB release CSV parity against the audited source YAML before relying on it. Store the last successful output and surface failed refreshes during maintenance. Defer SQL engines, frontend rendering frameworks, a charting dependency and a hosting provider until a measured requirement merits one.

Astro prerenders routes by default. Build-time collections can validate editorial metadata if the story set grows past simple typed modules. Test a repository subpath early, since a configured base affects internal links and asset URLs. The production toolchain and exact dependency pins are Phase 1 work. [Astro configuration](https://docs.astro.build/en/reference/configuration-reference/#output) · [Build-time content collections](https://docs.astro.build/en/guides/content-collections/) · [Astro base-path guidance](https://docs.astro.build/en/guides/deploy/github/)

## Alternatives and consequences

- A hand-built static HTML site would have a smaller toolchain today. The repeated chart, story and evidence structures would need a shared generation layer by the full pilot.
- A server-rendered stack would support arbitrary live queries. The pilot can compute its joins and indexes ahead of time, so a server would add infrastructure and runtime coupling without a reader-facing gain.
- A combined frontend and ingestion runtime could simplify language/toolchain setup. Python isolates upstream parsing and provides a direct CSV and validation workflow, while the exported contract lets the site build independently.
- Rules and provenance need to be explicit before expanding coverage. When pilot-scale filtering is slow, measure parsing and rendering, then partition by year or defer hydration. Consider a service only after those changes and an ADR with measured evidence.

## Contract and boundaries

The [draft contract](../phase-0/CONTRACT.md) defines the record boundary and connection semantics. Phase 1 is one page with native anchors and selected-title details, covering 16 May 1999 and the 1999–2008 title chart. Full Tapestry and Red Calendar queries belong to Phase 2. Precompute results at build time, serve facts and methods without JavaScript, keep source links local to the relevant claim, and map the first slice’s stable IDs into later shareable explorer URLs.
