# Phase 1 hybrid implementation review

The approved hybrid is now a static Astro experience. The Living Tapestry opens with the Stretford End and Monza and follows both teams across five editorial eras. The Red Archive opens dated exhibits within that narrative and keeps a path back to the originating chapter. **Jump to a year** compares the audited 1999–2008 league and constructors’ titles. [Hybrid decision](../../decisions/0003-tapestry-archive-hybrid.md) · [Approved concept studies](../vault/REVIEW.md)

## Browser captures

These are actual Chromium captures at 1440 × 900 desktop and 390 × 844 Android. Sections longer than the viewport continue below the capture.

| Scene | Desktop | Android |
| --- | --- | --- |
| Split supporter opening | [1440](screenshots/opening-1440.jpg) | [390](screenshots/opening-390.jpg) |
| The two origins | [1440](screenshots/origins-1440.jpg) | [390](screenshots/origins-390.jpg) |
| Memory and return | [1440](screenshots/memorial-1440.jpg) | [390](screenshots/memorial-390.jpg) |
| Open the 1999 crossing | [1440](screenshots/crossing-1440.jpg) | [390](screenshots/crossing-390.jpg) |
| Before Barcelona exhibit | [1440](screenshots/before-barcelona-1440.jpg) | [390](screenshots/before-barcelona-390.jpg) |
| The 2004 divergence | [1440](screenshots/divergence-1440.jpg) | [390](screenshots/divergence-390.jpg) |
| Ross Brawn’s account | [1440](screenshots/ross-brawn-1440.jpg) | [390](screenshots/ross-brawn-390.jpg) |
| Jump to a year, 2004 selected | [1440](screenshots/years-1440.jpg) | [390](screenshots/years-390.jpg) |
| Stretford End to Monza | [1440](screenshots/stretford-end-1440.jpg) | [390](screenshots/monza-390.jpg) |
| Munich Clock exhibit | [1440](screenshots/munich-clock-1440.jpg) | [390](screenshots/munich-clock-390.jpg) |

The implementation retains the concept’s two-panel colour opening, early paper timeline and dark 1999 spread. The museum exhibits keep one dominant plate or diagram with close captions. On small screens the exhibit title precedes the plate to establish context. The production year entry uses the audited comparison chart in place of bespoke, separately art-directed season screens. The 720 px inspection exposed overflow on the memorial heading. The museum layout now stacks below 761 px.

## Evidence and media

- The 1999 match and race use the validated same-date pair. The ten title rows preserve league season-ending year and F1 calendar-year semantics. The 2004 case gives the FA Cup win room alongside United’s third place and Ferrari’s constructors’ title. [Phase 0 data audit](../../phase-0/DATA-AUDIT.md) · [Claim register](../../phase-0/STORIES.md)
- The Brawn exhibit attributes the conversation and interpretation to his contemporary account. It links separately to the 2003 shared-title comparison. [The Guardian interview](https://www.theguardian.com/sport/2003/may/04/formulaone.formulaone2003) · [Autosport report](https://www.autosport.com/f1/news/grapevine-schumacher-inspired-by-manchester-united-5054603/5054603/)
- Wikimedia’s original image host returned HTTP 403 under Cloud policy. Production exhibits therefore use original graphic compositions and link verified documentary candidates with their author and licence. The two supporter plates are responsive WebP exports of the original concept artwork and the Munich Clock is an explicitly labelled motif. Final documentary photo crop review remains pending. [Photo records](../vault/REVIEW.md#photo-rights-and-availability)

## Verification

Format and Astro/TypeScript checks passed. Six fixture cases passed. Root and `/red-thread` static builds each generated six routes and passed all six browser regressions using system Chromium. Tests cover keyboard focus, touch, browser Back, no JavaScript and reduced motion, archive hops, deep links, data-chart/table parity, media decode, reflow and axe.

The visual review covered all exhibits and selected date states at 320, 390, 720, 768 and 1440 CSS pixels. A 720 × 450 CSS viewport at 2× device scale exercises the layout space of a 1440 × 900 display at 200%. Browser-toolbar zoom and spoken screen-reader checks remain open. Axe also passed the homepage and five individual exhibits at both capture sizes.

Cold mobile measurement in Chromium used 390 × 844, 1.6 Mbit/s download, 150 ms latency, 4× CPU slowdown and an empty cache. A representative load before the raster derivatives had LCP 2.75 seconds. The final representative load had LCP 1.06 seconds and CLS 0. These are local observations from two runs.

## Gate

Phase 1 is ready for owner review in the private preview. Phase 2 ingestion, date explorer and publication remain pending. [Handover](../../HANDOVER.md)
