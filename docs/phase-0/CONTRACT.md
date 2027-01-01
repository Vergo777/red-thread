# Draft public data contract

Proposed schema version `1`. Build validation enforces shapes, canonical IDs, dates, finished results, unique rows and references. Use an ISO calendar date string for an exact local date. A date carries precision. Preserve exact source locators and avoid projecting season, year or range records onto invented days.

| Shape | Required fields and constraints |
|---|---|
| Bundle | `schemaVersion`, `cutoff`, `sources`, `coverage`, `entities`, `matches`, `races`, `seasons`, `connections`, `stories`, `assets`. Deterministic sorted arrays. Adapter, rule and build versions belong in provenance. Keep verification/run time separate from deterministic content comparisons. |
| Source | `id`, publisher, URL, role (`dataset` or `fact_reference`), rights, optional revision/checksum, retrieved date, transformation note. Evidence references include source ID and record locator or a specific official URL. |
| Coverage | Competition ID, season key, included record types, expected/count when established, verification scope and explicit status (`fixture`, `complete`, `partial`, `unverified`). The single-date fixture and all ten title seasons have distinct scopes. An uncovered date yields unavailable coverage. Covered but empty yields no matching records. |
| Entity | Stable ID, sport, type, canonical label and scoped aliases. Map `Manchester United` explicitly. Use F1DB constructor ID `ferrari` with a distinct engine ID. |
| Football match | Stable ID from competition, season and home/away IDs for Phase 1 league fixtures, exact `dateLocal` if known, status, competition, season, home/away IDs, integer full-time score if finished, optional verified venue, evidence refs. Dates stay out of identity when a fixture can move. |
| Race | F1DB race ID under an F1 namespace, season, round, Grand Prix/circuit, exact race date if known, session kind, status, evidence refs and classifications. Each classification has driver ID, constructor ID, engine ID when available, classification rank/status and points when known. |
| Season | Stable competition/season ID, classification (`top_flight_league`, `f1_constructors`, later `f1_drivers`), comparison year, winner ID, status and evidence refs. Store league season key and F1 year separately. |
| Connection | Stable ID, participant record IDs, type, precision, evidence, explanation, calculation rule version for derived connections. Documented links have curated claims and attribution. Preserve granularity when rendering every edge. |
| Story and asset | Slug, status, claim IDs and sources, linked records, optional assets. Asset carries title, original source, creator, licence, necessarily precise context, modifications, alt text, derivative and reviewed state. |

## Acceptance rules

- Same day v1 compares exact venue-local dates for finished United Premier League matches and held F1 Grands Prix. Preserve distinct pairs, deduplicate by stable pair ID. Both-won requires a United full-time win and the F1 main race winner’s constructor to be Ferrari. Ferrari P1 and P2 is a single race event with two finishers. Weekend extension uses Fri–Sun local date grouping and avoids adding same-day pairs twice in combined counts.
- Shared title year v1 compares the football season end and F1 championship calendar year for completed seasons. Drivers’ titles, league cups, title-clinching dates and calendar windows retain their own semantics. Verified non-title years display differently from missing data.
- Phase 1 anchor IDs `#shared-date`, `#tapestry` and `#sources` are proposed and should match the approved artboard. The title chart links to ordered, source-backed detail, with the data table retained without JavaScript. In Phase 2 use a named year/date query with validated input and reset/back behavior. Build all URLs through one base-path-aware rule.
