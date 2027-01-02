# Phase 1 feature review

The article is served at the Cloud owner-only preview’s `/dist/` route. The local preview listener returned HTTP 200 over both loopback and the machine’s network address. The hosted gateway returned HTTP 401 to an unauthenticated request. Browser checks ran against the running preview service on port 3000.

## Observed browser checks

| Check | Observed result |
| --- | --- |
| 1440 × 900 desktop | Six archive photographs and the cover decoded. Five spreads filled the width at 792 px high. The Stretford End, Monza flag and crowd, 1999 celebration, Massa’s car and the rebuilt stand were visible in the crops. |
| 390 × 844 mobile, touch and 2× device scale | All images decoded. The five spreads filled the width at 717 px high. Subject positions retain the steps of the old terrace, the Monza flag, the raised arms in the celebration and Massa’s helmet. Captions follow their photographs. |
| Keyboard and reduced motion | Skip-to-story, the four chapter or year links, focus on fragment targets, year selection, the disclosure and Back worked at both requested viewport sizes. Reduced motion was emulated and scrolling remained native. |
| Responsive and accessibility suite | All seven Chromium tests passed at both root and `/red-thread`. The tests covered 320 through 1440 px, no-JavaScript navigation, Back, local anchor resolution, image loading, the expanded table and axe. The preview was also checked at 768 px and at a 720 px 2× reflow viewport. |
| Evidence spreads | The 1999 score and race places matched the fixture. The 2008 final totals rendered as 98 and 97 for the drivers and 172 and 151 for the constructors. |
| Build and data | The pinned Node 24.12.0 ran the format, Astro checks, six fixture cases and static builds successfully. System Chromium ran the browser checks. The fixture and tracked regression tests were preserved. |

[Desktop crops](screenshots/desktop.jpg) · [Mobile crops](screenshots/mobile.jpg) · [1999 reconstruction](screenshots/1999-desktop.jpg) · [2008 points graphic](screenshots/2008-mobile.jpg)

The original single-page cover and type scale match the accepted direction. The documentary spreads replace the illustration pair and let the reader see the two grounds, then return to specific moments in the account. The 1992 terrace image has lower definition than the later frames because the available source is 926 px wide. The Monaco 1999 and Lauda 1976 scenes and the Massa podium reaction have open picture searches. Spoken screen-reader testing and manual browser-toolbar zoom are still open. [Earlier visual review](../single-page/REVIEW.md) · [Photo notes](PHOTOGRAPHY.md) · [Source notes](SOURCES.md)
