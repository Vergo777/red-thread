export interface Citation {
  label: string;
  url: string;
}

export const vaultSources = {
  newton: {
    label: "Manchester United · Newton Heath",
    url: "https://www.manutd.com/en/club/history/history-by-decade/1878-1909",
  },
  unitedHistory: {
    label: "Manchester United · club history",
    url: "https://ir.manutd.com/company-information/history.aspx",
  },
  modena: {
    label: "Ferrari · 90 years of the Scuderia",
    url: "https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/pr_90_years_eng_fin.pdf#page=1",
  },
  formulaOneDebut: {
    label: "Ferrari · history and milestones",
    url: "https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/cos_ferrari_inizio_celebrazioni_70_anni_eng.pdf#page=3",
  },
  firstConstructors: {
    label: "Formula 1 · origins of the constructors’ championship",
    url: "https://www.formula1.com/en/latest/article/the-beginners-guide-to-the-f1-constructors-championship.66nTfWSqrUYv3bnbosPkHV",
  },
  munich: {
    label: "Manchester United · Munich Remembered",
    url: "https://www.manutd.com/en/club/history/munich-remembered",
  },
  clock: {
    label: "David Dixon · the Munich Clock at Old Trafford",
    url: "https://www.geograph.org.uk/photo/5671544",
  },
  lauda: {
    label: "Formula 1 · Lauda’s return at Monza",
    url: "https://www.formula1.com/en/latest/article/niki-laudas-1976-comeback-at-monza-f1s-best-drives-7.2unsQDzPIUws9wefP9N27Y.2unsQDzPIUws9wefP9N27Y",
  },
  constructors1976: {
    label: "Formula 1 · 1976 constructors",
    url: "https://www.formula1.com/en/results/1976/team",
  },
  drivers1976: {
    label: "Formula 1 · 1976 drivers",
    url: "https://www.formula1.com/en/results/1976/drivers",
  },
  cole: {
    label: "Premier League · Cole’s title decider",
    url: "https://www.premierleague.com/en/news/1213404/final-day-title-deciders-cole-rescues-man-utd-after-scare",
  },
  brawn: {
    label: "Autosport · Brawn’s account, June 2003",
    url: "https://www.autosport.com/f1/news/grapevine-schumacher-inspired-by-manchester-united-5054603/5054603/",
  },
  fandom: {
    label: "The Guardian · Brawn interview, May 2003",
    url: "https://www.theguardian.com/sport/2003/may/04/formulaone.formulaone2003",
  },
  league2004: {
    label: "Premier League · 2003/04 season",
    url: "https://www.premierleague.com/en/news/693629",
  },
  united2004: {
    label: "Manchester United · third place in 2003/04",
    url: "https://www.manutd.com/en/news/transfer-tales-gabriel-heinze-signing-for-man-utd",
  },
  cup2004: {
    label: "Manchester United · the 2004 FA Cup final",
    url: "https://www.manutd.com/en/news/glory-days-how-manchester-united-defeated-millwall-to-win-the-2004-fa-cup",
  },
  constructors2004: {
    label: "Formula 1 · 2004 constructors",
    url: "https://www.formula1.com/en/results/2004/team",
  },
  drivers2008: {
    label: "Formula 1 · 2008 drivers",
    url: "https://www.formula1.com/en/results/2008/drivers",
  },
} satisfies Record<string, Citation>;

export const archivePhotos = {
  terrace: {
    title: "Stretford End at Old Trafford, 2016",
    author: "HonorTheKing",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:Stretford_End,_Old_Trafford.jpg",
  },
  monza: {
    title: "Crowd below the Monza podium, 2011",
    author: "Nic Redhead",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    url: "https://commons.wikimedia.org/wiki/File:Tifosi_(6196236858).jpg",
  },
  clock: {
    title: "The Munich Clock at Old Trafford, photographed in 2009",
    author: "PeeJay2K3",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    url: "https://commons.wikimedia.org/wiki/File:Munich_Clock.jpg",
  },
  title: {
    title: "United’s league title celebration on 16 May 1999",
    author: "Seán Murray",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    url: "https://commons.wikimedia.org/wiki/File:1998-99_Premier_League_title_celebrations.jpg",
  },
};

export type ArchivePhoto = (typeof archivePhotos)[keyof typeof archivePhotos];

export type ExhibitSlug =
  | "stretford-end"
  | "monza"
  | "munich-clock"
  | "before-barcelona"
  | "ross-brawn";

interface Exhibit {
  type: string;
  title: string;
  summary: string;
  anchor: string;
  related: ExhibitSlug;
  relatedLabel: string;
  paragraphs?: string[];
  citations?: Citation[];
}

const { unitedHistory, clock, munich, brawn, fandom } = vaultSources;

export const exhibits = {
  "stretford-end": {
    type: "Supporters · Manchester",
    title: "The Stretford End",
    summary: "A view from the stand behind the goal at Old Trafford.",
    anchor: "open-stretford",
    related: "monza",
    relatedLabel: "Follow the crowd to Monza",
    paragraphs: [
      "United moved to Old Trafford in 1910. In HonorTheKing’s photograph of the Stretford End, the stand itself fills the frame. The roof and the rows beneath it give a sense of how many people a single end of the ground can hold.",
      "At Monza, a photograph from a different year records a crowd taking up a different kind of space. The grandstands give way to the straight beneath the podium.",
    ],
    citations: [unitedHistory],
  },
  monza: {
    type: "Supporters · Monza · 2011",
    title: "Below the podium",
    summary: "A crowd gathers on the straight after the Italian Grand Prix.",
    anchor: "open-monza",
    related: "stretford-end",
    relatedLabel: "Explore the Stretford End",
    paragraphs: [
      "Nic Redhead’s photograph shows spectators gathered beneath the podium after the 2011 Italian Grand Prix. Seen from above the crowd, the straight becomes a place to stand and watch as the race gives way to the ceremony.",
      "Seen alongside the Stretford End, the photograph invites a comparison between two ways of gathering. The scenes come from different years.",
    ],
  },
  "munich-clock": {
    type: "Objects · Manchester",
    title: "A clock for remembrance",
    summary: "An Old Trafford memorial to the people who died in 1958.",
    anchor: "open-clock",
    related: "stretford-end",
    relatedLabel: "Explore Old Trafford’s Stretford End",
    paragraphs: [
      "On 6 February 1958, a plane carrying the United party crashed after refuelling at Munich. Twenty-three people died, including eight United players. The dead also included club staff, journalists, crew and other passengers.",
      "The memorial clock was unveiled at Old Trafford in 1960. PeeJay2K3 photographed it in 2009, more than half a century after the crash.",
    ],
    citations: [munich, clock],
  },
  "before-barcelona": {
    type: "Same calendar day · 16 May 1999",
    title: "Before Barcelona",
    summary:
      "A title clincher at Old Trafford and two Ferraris on the Monaco podium.",
    anchor: "open-1999",
    related: "ross-brawn",
    relatedLabel: "See the Brawn exhibit from 2003",
  },
  "ross-brawn": {
    type: "Documented human connection · 2003",
    title: "The United fan on Ferrari’s pit wall",
    summary: "Ross Brawn’s account of a conversation with Michael Schumacher.",
    anchor: "open-brawn",
    related: "stretford-end",
    relatedLabel: "Explore United’s supporter culture",
    paragraphs: [
      "In May 2003, speaking during the Spanish Grand Prix weekend, Ferrari technical director Ross Brawn named Manchester United as his favourite football club.",
      "In June, Autosport relayed Brawn’s account of talking with Michael Schumacher about United’s comeback in the title race against Arsenal. Brawn saw an example of a team finding a response under pressure while Ferrari was having a difficult start of its own.",
      "United won the 2002/03 league and Ferrari won the 2003 constructors’ championship. The documented connection is Brawn’s account of the conversation. The two titles also form a separate comparison-year overlap.",
    ],
    citations: [fandom, brawn],
  },
} satisfies Record<ExhibitSlug, Exhibit>;

export const homeUrl = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/`;

export function archiveUrl(slug: ExhibitSlug) {
  return `${homeUrl}archive/${slug}/`;
}
