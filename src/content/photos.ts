export interface ArchivePhoto {
  file: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
  author: string;
  licenseVersion?: string;
  licenseKind?: "by" | "by-sa";
  sourceFile: string;
  position?: { desktop: string; mobile: string };
}

export const archivePhotos = {
  terrace1992: {
    file: "terrace-1992",
    width: 926,
    height: 599,
    title: "Stretford End, 1992",
    caption:
      "The old Stretford End in March 1992, seen from a box before the terrace was demolished that summer.",
    alt: "Concrete steps, yellow aisles and low roof supports behind the goal at Old Trafford.",
    author: "Øyvind Vik",
    sourceFile: "Stretford_end_1992.JPG",
    position: { desktop: "50% 48%", mobile: "48% 48%" },
  },
  terrace: {
    file: "stretford",
    width: 2000,
    height: 1125,
    title: "Stretford End, Old Trafford",
    caption:
      "The rebuilt Stretford End in April 2016. The name of the old standing terrace is spelled out across the seats.",
    alt: "Sun cuts across the pitch in front of two tiers of red seats spelling Stretford End.",
    author: "HonorTheKing",
    licenseVersion: "4.0",
    sourceFile: "Stretford_End,_Old_Trafford.jpg",
    position: { desktop: "50% 53%", mobile: "55% 50%" },
  },
  monza: {
    file: "monza",
    width: 2000,
    height: 1325,
    title: "Tifosi (6196236858)",
    caption:
      "Spectators gather beneath the podium after the Italian Grand Prix, 11 September 2011. Ferrari’s Fernando Alonso finished third.",
    alt: "Hands, cameras and a raised yellow flag fill the track below the Monza grandstand.",
    author: "Nic Redhead",
    licenseVersion: "2.0",
    sourceFile: "Tifosi_(6196236858).jpg",
    position: { desktop: "50% 43%", mobile: "85% 44%" },
  },
  clock: {
    file: "clock",
    width: 354,
    height: 472,
    title: "Munich Clock",
    caption: "The Munich Clock at Old Trafford, photographed in July 2009.",
    alt: "A clock on a brick wall marked FEB 6th 1958 and MUNICH.",
    author: "PeeJay2K3",
    licenseVersion: "3.0",
    sourceFile: "Munich_Clock.jpg",
  },
  title: {
    file: "title",
    width: 2000,
    height: 1415,
    title: "1998–99 Premier League title celebrations",
    caption:
      "United celebrate at Old Trafford after beating Tottenham and securing the league, 16 May 1999.",
    alt: "United players raise their arms beneath the champions banner as confetti falls in front of a packed stand.",
    author: "Seán Murray",
    licenseVersion: "2.0",
    sourceFile: "1998-99_Premier_League_title_celebrations.jpg",
    position: { desktop: "50% 82%", mobile: "59% 63%" },
  },
  massa: {
    file: "massa",
    width: 2000,
    height: 1334,
    title: "Felipe Massa 2008 Brazilian Grand Prix",
    caption:
      "Felipe Massa at Interlagos on 2 November 2008, the day he won his home Grand Prix for the second time.",
    alt: "Massa’s green and yellow helmet above the cockpit of his red Ferrari, against a yellow and red barrier.",
    author: "diogo dubiella",
    licenseVersion: "2.0",
    sourceFile: "Felipe_Massa_2008_Brazilian_Grand_Prix.jpg",
    position: { desktop: "50% 68%", mobile: "56% 53%" },
  },
  brawn: {
    file: "brawn",
    width: 643,
    height: 1187,
    title: "Ross Brawn 2006-12-09 001",
    caption:
      "Ross Brawn at Ferrari’s Christmas party, December 2006. This portrait is from three years after the Barcelona episode.",
    alt: "Ross Brawn in a suit and tie at an indoor event.",
    author: "fry_theonly",
    licenseVersion: "2.0",
    licenseKind: "by-sa",
    sourceFile: "Ross_Brawn_2006-12-09_001.jpg",
  },
  monza1996: {
    file: "monza1996",
    width: 900,
    height: 600,
    title: "Tifosi GP Monza 1996",
    caption:
      "Ferrari supporters at Monza in 1996, the first season Schumacher raced for the team.",
    alt: "A packed crowd with a huge red Ferrari flag.",
    author: "atom69",
    licenseVersion: "2.0",
    licenseKind: "by-sa",
    sourceFile: "Tifosi_GP_Monza_1996.jpg",
  },
  maranello: {
    file: "maranello",
    width: 1800,
    height: 900,
    title: "FerrariMaranelloWestEntry1",
    caption:
      "The west entrance to Ferrari’s facility in Maranello, October 2011.",
    alt: "The brick Ferrari factory entrance with yellow signage and gates.",
    author: "SurfAst",
    licenseVersion: "3.0",
    licenseKind: "by-sa",
    sourceFile: "FerrariMaranelloWestEntry1.jpg",
  },
  mosaic: {
    file: "mosaic",
    width: 1200,
    height: 800,
    title: "For Sir Matt mosaic",
    caption:
      "United supporters form a tribute to Matt Busby before the Champions League final in Rome, May 2009.",
    alt: "A stadium end occupied by a red and white supporter mosaic.",
    author: "dylanchubb",
    licenseVersion: "2.0",
    licenseKind: "by",
    sourceFile: "For_Sir_Matt_mosaic.jpg",
    position: {
      desktop: "50% 50%",
      mobile: "50% 50%",
    },
  },
  lauda: {
    file: "lauda",
    width: 1788,
    height: 1200,
    title: "Niki Lauda 1976 Long Beach",
    caption:
      "Niki Lauda at Ferrari’s pit wall at Long Beach, 1976, before his accident at the Nürburgring.",
    alt: "Lauda and Ferrari personnel seated and standing behind the pit wall.",
    author: "Christian Sinclair",
    licenseVersion: "2.0",
    licenseKind: "by",
    sourceFile: "Niki_Lauda_1976_Long_Beach.jpg",
    position: {
      desktop: "50% 50%",
      mobile: "50% 50%",
    },
  },
  f399: {
    file: "f399",
    width: 1800,
    height: 1039,
    title: "Michael Schumacher Ferrari F399 Petersen Automotive Museum",
    caption:
      "Schumacher’s 1999 Ferrari F399 on display at the Petersen Automotive Museum. This is an exhibit photograph, not the Monaco race.",
    alt: "A red Ferrari F399 displayed indoors, with other racing cars nearby.",
    author: "TaurusEmerald",
    licenseVersion: "4.0",
    licenseKind: "by-sa",
    sourceFile:
      "Michael_Schumacher_Ferrari_F399_Petersen_Automotive_Museum.jpg",
  },
  ferguson: {
    file: "ferguson",
    width: 1024,
    height: 855,
    title: "Alex Ferguson 2011",
    caption:
      "Alex Ferguson in 2011, two years before his retirement from United.",
    alt: "Ferguson applauds on the edge of a football pitch.",
    author: "Andrea Sartorati",
    licenseVersion: "2.0",
    licenseKind: "by",
    sourceFile: "Alex_Ferguson_2011.jpg",
  },
  schumacher: {
    file: "schumacher",
    width: 1200,
    height: 1800,
    title: "Michael Schumacher win 2004",
    caption:
      "Michael Schumacher celebrates winning the 2004 United States Grand Prix at Indianapolis.",
    alt: "A red-gloved hand raised from the cockpit of Schumacher’s Ferrari.",
    author: "Rick Dikeman",
    licenseVersion: "3.0",
    licenseKind: "by-sa",
    sourceFile: "Michael_Schumacher_win_2004.jpg",
  },
  fcSpade: {
    file: "fc-spade",
    width: 1800,
    height: 1482,
    title: "F.C. United – Spade in the ground",
    caption:
      "The ceremony marking the start of construction of FC United’s own ground, November 2013.",
    alt: "A group of people gather around a spade on a grassy site.",
    author: "Delusion23",
    licenseVersion: "3.0",
    licenseKind: "by-sa",
    sourceFile: "F.C._United_–_Spade_in_the_ground.JPG",
  },
  fcGround: {
    file: "fc-ground",
    width: 1800,
    height: 1200,
    title: "Broadhurst Park from SMRE by Mark Lee",
    caption:
      "Broadhurst Park seen from the St Mary’s Road End before FC United played Curzon Ashton, August 2015.",
    alt: "A green pitch seen beneath a covered red terrace.",
    author: "Mark Lee",
    licenseVersion: "4.0",
    licenseKind: "by-sa",
    sourceFile: "Broadhurst_Park_from_SMRE_by_Mark_Lee.jpg",
  },
  leclerc: {
    file: "leclerc",
    width: 1600,
    height: 1200,
    title: "Leclerc Monza19",
    caption:
      "Charles Leclerc races past the spectators at Monza, 8 September 2019.",
    alt: "A red Ferrari on the circuit, watched by spectators and a large Ferrari flag.",
    author: "Sandrino 14",
    licenseVersion: "4.0",
    licenseKind: "by-sa",
    sourceFile: "Leclerc_Monza19.jpg",
    position: {
      desktop: "50% 50%",
      mobile: "50% 50%",
    },
  },
  monza2026: {
    file: "monza2026",
    width: 1800,
    height: 1350,
    title: "Ferrari fans at Monza",
    caption:
      "Supporters at Monza in September 2026. A later photograph of the crowd, not a depiction of the 2019 or 2024 victories.",
    alt: "Rows of spectators, many wearing red caps and Ferrari shirts.",
    author: "Gzzz",
    licenseVersion: "4.0",
    licenseKind: "by-sa",
    sourceFile: "Ferrari_fans_at_Monza.jpg",
    position: {
      desktop: "50% 50%",
      mobile: "50% 50%",
    },
  },
} satisfies Record<string, ArchivePhoto>;
