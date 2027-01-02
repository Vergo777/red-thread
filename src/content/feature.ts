import type { Citation } from "./vault.ts";

const cite = (label: string, url: string): Citation => ({ label, url });

export const featureSources = {
  quinton: cite(
    "Lower Block · Duncan Quinton's recollections, 2025",
    "https://lowerblock.com/articles/old-trafford-memories-1990-2025-a-lifelong-manchester-united-fans-journey/",
  ),
  tomArnold: cite(
    "RMC Motori · Giuseppe Magni interviews Tom Arnold, 2019 (Italian)",
    "https://www.rmcmotori.com/f1/f-1-dall-inghilterra-a-maranello-la-storia-di-tom-arnold-il-tifoso-ferrari-che-non-ti-aspetti/",
  ),
  ragni: cite(
    "F1Destinations · Andrew Balfour interviews Marco Ragni, 2014",
    "https://gpdestinations.com/travelling-f1-superfan-interview-marco-ragni/",
  ),
  unitedTitles: cite(
    "Manchester United · league championship roll",
    "https://www.manutd.com/en/club/history/trophy-room/league-titles",
  ),
  monzaCulture: cite(
    "Autodromo Nazionale Monza · Ferrari supporters and the circuit",
    "https://www.monzanet.it/en/tifoseria-ferrari-and-the-temple-of-speed/",
  ),
  uefaFerguson: cite(
    "UEFA · Ferguson's retirement, 8 May 2013",
    "https://www.uefa.com/news-media/news/0209-0e9f7accf29b-6d735ba33405-1000--sir-alex-to-retire-at-the-end-of-the-season/",
  ),
  reuters2000: cite(
    "Reuters via ESPN · Italy celebrates, 8 October 2000",
    "https://assets.espn.com/auto/news/2000/1008/807480.html",
  ),
  maranello2000: cite(
    "Maranello+ · the celebrations in the town square",
    "https://www.maranelloplus.com/en/storia/the-party-to-celebrate-the-return-of-the-world-title/",
  ),
  mayor2000: cite(
    "The Independent · Frances Kennedy in Italy, 8 October 2000",
    "https://www.the-independent.com/sport/motor-racing/fans-celebrate-victory-as-a-family-affair-636015.html",
  ),
  ferrariHonours: cite(
    "Scuderia Ferrari Club · roll of honour, 2015 handbook",
    "https://www.scuderiaferrari.club/wp-content/uploads/2017/12/Handbook_2015.pdf#page=2",
  ),
  fiaHistory: cite(
    "FIA · 2024 Monaco GP media kit, championship history",
    "https://www.fia.com/sites/default/files/f1_gp_mco_2024_official_media_kit_gb.pdf#page=57",
  ),
  todt: cite(
    "Alain Elkann · interview with Jean Todt",
    "https://www.alainelkanninterviews.com/jean-todt/",
  ),
  todtFia: cite(
    "FIA · Jean Todt curriculum vitae",
    "https://www.fia.com/sites/default/files/jt_cv_2021_eng.pdf#page=1",
  ),
  todtRecruit: cite(
    "Motorsport.com · Todt on recruiting Schumacher, Brawn and Byrne",
    "https://www.motorsport.com/f1/news/jean-todt-on-how-he-convinced-michael-schumacher-to-sign-with-ferrari-in-a-single-day/10815345/",
  ),
  brawnStability: cite(
    "Autosport · Brawn on stability at Ferrari, 2004",
    "https://www.autosport.com/f1/news/brawn-stability-key-for-success-5064954/5064954/",
  ),
  brawnDeparture: cite(
    "Ferrari announcement via F1Technical, October 2006",
    "https://www.f1technical.net/news/4318",
  ),
  fcHistory: cite(
    "FC United · history of the supporter-owned club",
    "https://fc-utd.co.uk/history",
  ),
  fcBradley: cite(
    "FC United · remembrance of John Bradley",
    "https://fc-utd.co.uk/news-story/john-bradley--rest-in-peace",
  ),
  fcTwenty: cite(
    "FC United · twenty years on, 2025",
    "https://fc-utd.co.uk/news-story/fc-united-twenty-years-on-redefining-modern-football",
  ),
  leclercMother: cite(
    "Formula 1 · Leclerc remembers Monza 2019, 2022",
    "https://www.formula1.com/nl-NL/latest/article/its-a-dream-come-true-what-racing-in-red-at-monza-means-to-ferraris-leclerc.1BInUOCrofU3fBSxBM6fb6",
  ),
  brawnMonza: cite(
    "Formula 1 · Ross Brawn's Monza review, 2019",
    "https://www.formula1.com/it-IT/latest/article/rosss-italian-gp-review-an-incredible-spectacle-in-monza.5KgKcpHswqLSRYYFb6LZMn.5KgKcpHswqLSRYYFb6LZMn",
  ),
  fa2024: cite(
    "The FA · Garnacho and Mainoo, 25 May 2024",
    "https://www.thefa.com/news/2024/may/25/fa-cup-final-manchester-united-reaction-20242505",
  ),
  reutersMonza2024: cite(
    "Reuters · Leclerc wins at Monza, 1 September 2024",
    "https://www.reuters.com/sports/formula1/leclerc-delivers-home-win-ferrari-monza-2024-09-01/",
  ),
  pl2024: cite(
    "Premier League · season tables, 2025/26 handbook",
    "https://resources.premierleague.pulselive.com/premierleague/document/2025/07/24/99839920-d274-42aa-a2ac-e5612b4f6c61/PL_Handbook_25-26_Digital_24.07.pdf#page=401",
  ),
  f1Team2024: cite(
    "Formula 1 · 2024 teams' standings",
    "https://www.formula1.com/en/results/2024/team",
  ),
  stadium2026: cite(
    "Manchester United Supporters' Trust · December 2026 stadium survey",
    "https://www.imust.org.uk/Blog/Entry/must-survey-manchester-united-fans-swing-hugely-against-new-stadium-plans",
  ),
  stadiumReuters: cite(
    "Reuters · supporters' stadium preferences, 14 December 2026",
    "https://www.reuters.com/sports/soccer/man-united-fan-support-new-stadium-nearly-halves-survey-finds-2026-12-14/",
  ),
  pl2025: cite(
    "Premier League · 2024/25 final table",
    "https://www.premierleague.com/en/tables/premier-league/2024-25",
  ),
  pl2026: cite(
    "Premier League · 2025/26 final table",
    "https://www.premierleague.com/en/tables/premier-league/2025-26",
  ),
  f1Driver2025: cite(
    "Formula 1 · 2025 drivers' standings",
    "https://www.formula1.com/en/results/2025/drivers",
  ),
  f1Team2025: cite(
    "Formula 1 · 2025 teams' standings",
    "https://www.formula1.com/en/results/2025/team",
  ),
  f1Driver2026: cite(
    "Formula 1 · 2026 drivers' standings",
    "https://www.formula1.com/en/results/2026/drivers",
  ),
  f1Team2026: cite(
    "Formula 1 · 2026 teams' standings",
    "https://www.formula1.com/en/results/2026/team",
  ),
  f1Driver2024: cite(
    "Formula 1 · 2024 drivers' standings",
    "https://www.formula1.com/en/results/2024/drivers",
  ),
} satisfies Record<string, Citation>;

// Editorial evidence, not a replacement for the Phase 0 whole-season fixture.
// Football seasons are identified by their ending year; F1 seasons by calendar year.
export const waitPeriods = [
  {
    label: "United · English league",
    start: 1967,
    end: 1993,
    ended: true,
    sport: "united",
  },
  {
    label: "Ferrari · drivers",
    start: 1979,
    end: 2000,
    ended: true,
    sport: "ferrari",
  },
  {
    label: "Ferrari · constructors",
    start: 1983,
    end: 1999,
    ended: true,
    sport: "ferrari",
  },
  {
    label: "United · English league",
    start: 2013,
    end: 2026,
    ended: false,
    sport: "united",
  },
  {
    label: "Ferrari · drivers",
    start: 2007,
    end: 2026,
    ended: false,
    sport: "ferrari",
  },
  {
    label: "Ferrari · constructors",
    start: 2008,
    end: 2026,
    ended: false,
    sport: "ferrari",
  },
] as const;

export const waitingYears = (period: (typeof waitPeriods)[number]) =>
  period.end - period.start;

// Milestones use the racing season for Brawn and Schumacher, not contract signing.
export const leaders = [
  {
    name: "Alex Ferguson",
    role: "United manager",
    start: 1986,
    end: 2013,
    sport: "united",
    titles: [{ year: 1993, label: "First league title" }],
  },
  {
    name: "Jean Todt",
    role: "Ferrari sporting leadership",
    start: 1993,
    end: 2008,
    sport: "ferrari",
    titles: [
      { year: 1999, label: "First constructors' title" },
      { year: 2000, label: "First drivers' title" },
    ],
  },
  {
    name: "Michael Schumacher",
    role: "Ferrari race driver",
    start: 1996,
    end: 2006,
    sport: "ferrari",
    titles: [{ year: 2000, label: "First drivers' title with Ferrari" }],
  },
  {
    name: "Ross Brawn",
    role: "Ferrari technical director",
    start: 1997,
    end: 2006,
    sport: "ferrari",
    titles: [{ year: 1999, label: "First constructors' title with Ferrari" }],
  },
] as const;
