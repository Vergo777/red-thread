# Phase 0 design review

**Recommendation: Impression.** The dark cover turns the two red threads into an editorial image. Warm paper slows the reading pace for the opening chapter and 16 May 1999. The threads then become two directly labelled championship tracks in the Tapestry. That progression gives the visual motif a job in each scene and gives the same-day discovery its own moment.

| Direction | Review frames | Editorial tradeoff |
| --- | --- | --- |
| Impression | [Cover](impression.html#cover), [prologue](impression.html#prologue), [shared date](impression.html#shared-date), [Tapestry](impression.html#tapestry) | The cinematic cover and paired date spread give the story more room to build. The chart needs disciplined decoration so the marks can carry the data. |
| Timing Sheet | [Cover](timing-sheet.html#cover), [prologue](timing-sheet.html#prologue), [shared date](timing-sheet.html#shared-date), [Tapestry](timing-sheet.html#tapestry) | The oversize condensed masthead, precise rules and tabular results make comparisons fast to scan. The date reads as a compact reference spread and the visual transition from story to data is quieter. |

Open the HTML files directly in a browser for the editable design frames. Each frame reflows with the viewport. The checked-in [screenshots](screenshots/) record Chromium renders. The HTML is the composition, copy and behavior reference for whichever direction is approved.

## Impression storyboard

| Scene | 1440 px desktop | 390 px mobile |
| --- | --- | --- |
| Cover | The wordmark, location line and three section links fit in a slim masthead. Two headline lines, a short deck and the story link sit to the left of an original screenprint-style plate. A sliver of the paper prologue follows the dark first fold. | The masthead has a second row for the section links. Headline, deck and story link precede the plate in reading order and the illustration credit stays directly beneath it. |
| Prologue | A wide paper spread balances a short serif reading column with one original pitch print. The section line establishes chapter and place. An underlined date link advances the reader. | Heading, prose, date link and print use one column. No sticky link occupies the reader’s small viewport. |
| 16 May 1999 | A single date stands above two equal spreads. Venue, exact result, short context and a claim-level source follow each plate. A gold stitched gutter aligns the results, with the same-calendar-day rule and a Tapestry link directly below. | The same-date heading precedes both outcomes. A vertical stitch groups the two events, their sources remain in reading order, and each result can be read at full text size. |
| Tapestry | The title comparison spans a full editorial plot and adjacent 1999 aside. All ten years are visible, each at the same increment, including the years with neither title. A native expandable table follows the legend and plot. | The plot turns into a vertical list of ten years, with directly labelled United and Ferrari columns. Mark shapes and shared-year bridges remain visible. The source-linked evidence aside follows the plot. |

The article and the same-day comparison share a reading rhythm. A longer future chapter can use the prologue column width and replace its single plate with an authentic rights-cleared figure or a typographic pull fact. The 16 May scene links to the selected 1999 evidence state at [#evidence-1999](impression.html#evidence-1999). The Tapestry itself starts at [#tapestry](impression.html#tapestry).

## Layout, type and palette

- The desktop grid uses approximately 6% outer gutters and a 1,320 CSS px maximum spread. At 768 px the cover and paired date remain two-column and the Tapestry evidence aside moves below. At 680 px and below the story stacks with a 22 px minimum page gutter.
- Impression uses an old-style serif with italic contrast in the cover title, a restrained sans for navigation and citations, and monospaced chart years. The frame uses local system faces and fallbacks. Source Serif 4 and Source Sans 3 are candidates for a Phase 1 metric and licence check before bundling. Keep the frame’s type hierarchy and line breaks when deciding the font.
- Timing Sheet uses a condensed editorial sans for headlines, serif for prose, and monospaced labels and results. It trades full-width color changes for rules, a margin register and the contrast between paper and a red upright print.
- Impression’s cover is burgundy `#24151B` with ivory `#FBEFE0` and italic rose `#ECC0AB`. The reading paper is `#F2E9DB` with ink `#291C1C`. The same-day spread uses `#EADCCC` and the Tapestry uses carbon `#24191A`. Rules and figure framing stay quiet.
- Burgundy and coral distinguish the two sports. Circles identify United league titles and squares identify Ferrari constructors’ titles. Gold stitches identify a relationship alongside explicit text, orientation and legend. On the title chart a bridge means titles aligned by football season ending year and F1 calendar year. On the date spread a stitched gutter and diamond mean the fixtures share a calendar day. A future documented historical link needs its own label and symbol.
- Calculated foreground/background ratios include 15.46:1 for cover ivory, 10.60:1 for cover rose, 13.67:1 for paper ink and 6.26:1 for same-day links. The United, Ferrari and relationship marks against Tapestry carbon measure 6.87:1, 8.27:1 and 9.41:1 respectively. The warm-paper stitch contrasts at 4.34:1 against the date spread and is accompanied by a text explanation.

## Interaction and motion

The concepts use native scrolling, links and a native table disclosure. The first site slice should preserve that readable baseline. In Phase 1, the cover can get a brief decorative thread reveal, followed by a discrete emphasis of the same-calendar-day stitch when the linked spread is in view. Keep the complete image legible before enhancement and the same-day results visible throughout. Any 150–300 ms reveal should use opacity or stroke progress without affecting layout, line reading or scroll position.

Honor `prefers-reduced-motion` with the complete static artwork and immediate navigation. Preserve natural focus order, a skip link, a visible focus outline, and aim for 44 px targets where practical. Keep meaningful result text, sport names, dates and links in HTML. The plate illustrations are decorative with visible credits. The chart’s data table and explanatory paragraph supply accessible equivalents to the plotted comparisons. Full date controls, filters, next and previous selection, persistent URLs, and an empty coverage state belong to the Phase 2 explorer.

## Illustration and source treatment

The four SVG plates in this directory are original graphic studies by The Red Thread. They use abstract pitch geometry, trajectories and print registration. Their HTML captions identify them as illustrations. Use these rights-safe plates as a coherent Phase 1 fallback while the project confirms specific documentary assets. If licensed photography is approved, verify depicted event and crop permission with the research manifest. Put the creator, licence and source directly beneath the figure and repeat those credits in the site source register.

The result panels anchor evidence to the specific match and race. Keep both sources adjacent to the claims. The Tapestry links to the official championship histories and explains the comparison rule. [Seed research](../../SEED_STORIES.md) documents the factual starting points and caveats.

## Composition studies

The built-in ImageGen tool produced layout studies for both directions and the Impression interior scenes. These are ancillary visual references. The production-facing layouts, text, evidence links, illustrations, and plotted values are recorded in the HTML and SVG frames.

| Study | Treatment carried into the frame | Artboard decision |
| --- | --- | --- |
| [Desktop cover](studies/impression-cover.webp) | Dual red artwork, dark surrounding color, high-contrast two-line serif and immediate entry into the story | Framed the plate beside the type, integrated the masthead with the dark cover and wrote a deck naming both teams. |
| [Mobile cover](studies/impression-mobile-cover.webp) | Stacked story hierarchy and plate credit | Kept three ordinary section links on their own row and shortened the plate crop to show the paper transition sooner. |
| [Prologue](studies/impression-chapter.webp) | Paper spread, editorial text at left and full graphic at right | Used shorter copy, a landscape print and a visible in-context credit. |
| [Same day](studies/impression-shared-date.webp) | Shared date, equal visual weight for both sports and a central relationship stitch | Used open panels, original abstract plates, named individual results and direct source links. |

Two generated studies contained invented dates or inaccurate chart marks and were excluded from the retained references. The Timing Sheet HTML retains the alternate study’s typographic poster and narrow red plate. The Tapestry HTML retains the chart study’s carbon field, two labelled tracks and editorial evidence region with year marks drawn from the checked pilot record. The [retained prompt set](studies/PROMPTS.md) records how the references were made.
