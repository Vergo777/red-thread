# Product brief

## Core thesis
Two red sporting icons shaped generations of fans and dominated across overlapping periods. Their successes, failures and expectations invite a question: can a successful inheritance become a burden? The site should uncover real commonalities and divergences between Manchester United and Scuderia Ferrari, and let the reader discover new connections. The thesis is a question, not a predetermined answer.

**Project name:** The Red Thread (working name). Tagline: Manchester · Maranello. Independent fan project. English first. Global audiences welcome; no localization until justified. Intended to be free to read, low-cost to operate, mobile-first as well as cinematic on desktop.

## Audience and outcomes
- A fan of both teams wants to relive their shared history and find something surprising.
- A fan of one team learns the other context without prior expertise.
- A sports/data enthusiast can interrogate claims, reproduce calculations, compare dates/seasons and follow sources.
- A returning visitor finds new calendar connections as games and races take place.

Success: within a minute a visitor understands the relationship and encounters a surprising, verifiable discovery. After reading, they can explain the shared golden age and at least one important divergence; can open sources; and can explore another date/era without leaving the experience.

## Information architecture
1. **The Story** (default landing, scroll-driven): narrated magazine feature, visually diverse chapters with embedded evidence and a beautiful continuous red-thread motif.
2. **The Tapestry**: full dual chronological timeline explorer, navigable by year, era, event type and significance. Shareable date/event anchors. The story links into this view, and vice versa.
3. **Red Calendar**: today's historical anniversaries and upcoming relevant fixtures/races, same-day/weekend discoveries, date picker; shareable deep links.
4. **Heritage Paradox** / **Compare Eras**: an accessible, statistically defensible comparison area, embedded in narrative and optionally its own page once useful.
5. **Methodology & Credits**: sources, snapshot dates, licenses, exact definitions, data gaps, editorial corrections policy, disclaimer. Contextual citations and credits should be accessible from each scene rather than hidden only here.

Desktop navigation: compact wordmark, chapter navigator, Explore / Calendar / Sources; mobile: discrete top and chapter jump affordance rather than busy chrome. Keep natural reading journey even with JS off. A first vertical slice can put these chapters on a single page and expose separate routes only when developed.

## Narrative arc (editorial outline, not prewritten factual claims)
- **Prologue: The colour of expectation.** Two parallel institutions/places. Open with a strong juxtaposed historic scene. One clear idea, followed by the surprising shared date.
- **Origins and traditions:** Newton Heath / Old Trafford; Ferrari / Maranello and early Grand Prix. Distinguish club history from F1 World Championship (1950 onward); no forced comparison before both are active. Historical tragedies, if included, get sensitive researched treatments and no gamification.
- **The architects of greatness:** Ferguson's project; the Todt–Brawn–Schumacher era. Compare organisational stability and development with sourced milestones. Don't reduce dynasties to individuals.
- **16 May 1999:** United's title and Ferrari's Monaco 1–2. An opening proof of the connection engine with actual dates, context, two sources and the option to see the rest of that year.
- **Parallel empires, 1999–2008:** shared titles, race/season milestones, contrasting calendars, relationship bridges. Ross Brawn and the 2003 inspiration, shared Vodafone sponsor. Gold intersections visibly represent shared championship-end years, not identical days.
- **The last summit:** Ferrari's 2008 constructors' title (separate from driver's title), United's last league title in 2013. Both retain significant histories; neither identical nor static.
- **The weight of heritage:** post-dynasty performance, near misses, recovery, leadership and rival context. Frame metrics carefully; one win, cup or podium is not the championship.
- **December 2026: the question in Abu Dhabi:** documented Vasseur / Mourinho comparison and wider context; Vasseur defended Ferrari's proximity to title contention. It is not necessarily evidence of identical decline. Conclude with unresolved possibilities and living timeline/calendar.
- **Epilogue: The thread continues.** Ongoing results, future landmarks, visitor explore links. No speculative story presented as fact.

## Interaction inventory
- Scroll-led exploration; optional chapter jump and progress. Native vertical scroll with pinned visual sequences only where helpful; no forced pacing.
- Click/tap timeline nodes -> focused evidence panel or inline article excerpt, related nodes, exact date, match/race result, citations. Keyboard equivalent and persistent URL.
- Hover/focus previews are enhancements, not sole access; dates/events have meaningful links and touch states.
- Filters: common wins only; championship links; direct historical connections; key personalities; eras; football/F1/both; optionally same-day vs championship-year vs documented link. Empty states explain coverage, not false zeros.
- Scrubber/year picker + previous/next; browser Back and deep links work. Mobile stacked two tracks around a central axis with date labels and bridge explanation, optional full table.
- Calendar: choose date, show separate events and explicit joint insight if present; if neither present show no recorded events in known dataset and what range is covered.
- Story comparisons: small multiples, directly labelled lines, shareable selections; support screen readers with data table/text summary. No deceptive dual-axis scales.
- Citation drawer/inline footnotes; media credits under images and full attribution; related source context, no copy of protected article text.

## What is actually novel
Cross-domain joins over dates and title years, recurring story discoveries; actual documented people and links; comparative history and dynamics with uncertainty. Avoid a basic fixtures/standings feed. Prioritize a spectacular signature feature over feature count.

## Scope
**MVP**: 1999–2008 pilot with 16 May 1999, championship-year overlap, Brawn story, verified photos or deliberately designed creditable alternatives, readable responsive story; real underlying data and sources; functional Tapestry explorer of the pilot; basic date calendar. See Phase 1/2 for incremental gates. Expand to 1950–present as coverage allows. Earlier context narrative only until validated.

**Later**: fuller eras, yearly recap, compare era mode, automated refresh, share cards, curated timeline contributions, international languages or generalisation to other clubs/constructors after the core is excellent.

**Not planned**: live commentary, betting, fantasy, fan forum, account/login, streaming, scraping proprietary live APIs, generic stats portal, AI chatbot, automatic generated news/quotes, copied site identity or unnecessary music. No advertising or paid infrastructure without approval.

## Editorial principles
Distinguish:
- verified fact/result;
- derived statistical overlap (with rule, coverage and reproducible computation);
- documented connection (with primary or reputable contemporary reporting);
- interpretation (with attribution/context);
- clearly labelled hypothetical or illustrative representation.
No sensationalism, forced correlation, quote fabrication, misleading images or equivalence. Treat both teams and their rivals fairly; include counterexamples and limitations. No invented recent results. Corrections can be recorded in Git with source, date and reason.
