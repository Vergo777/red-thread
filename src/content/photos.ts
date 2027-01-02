export interface ArchivePhoto {
  file: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
  author: string;
  licenseVersion?: string;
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
} satisfies Record<string, ArchivePhoto>;
