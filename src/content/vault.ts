export interface Citation {
  label: string;
  url: string;
}

const cite = (label: string, url: string): Citation => ({ label, url });

export const vaultSources = {
  terraces: cite(
    "The Independent · Henry Winter, August 1992",
    "https://www.independent.co.uk/sport/football-the-end-of-the-end-approaches-football-supporters-are-being-forced-to-change-their-sporting-habits-of-a-lifetime-henry-winter-reports-1541635.html",
  ),
  monza2011: cite(
    "Formula 1 · 2011 Italian GP classification",
    "https://www.formula1.com/en/results/2011/races/40/italy/race-result",
  ),
  newton: cite(
    "Manchester United · Newton Heath",
    "https://www.manutd.com/en/club/history/history-by-decade/1878-1909",
  ),
  oldTrafford: cite(
    "Manchester United · opening of Old Trafford",
    "https://www.manutd.com/en/news/old-trafford-stadium-history-1910-to-1930",
  ),
  modena: cite(
    "Ferrari Museum · the Scuderia’s foundation",
    "https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/pr_90_years_eng_fin.pdf#page=1",
  ),
  alfa: cite(
    "Alfa Romeo Museum · the Scuderia’s first cars",
    "https://www.museoalfaromeo.com/en-us/news/Pages/90-anni-Scuderia-Ferrari.aspx",
  ),
  formulaOneDebut: cite(
    "Ferrari · factory and racing milestones",
    "https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/cos_ferrari_inizio_celebrazioni_70_anni_eng.pdf#page=3",
  ),
  firstConstructors: cite(
    "Formula 1 · origins of the constructors’ championship",
    "https://www.formula1.com/en/latest/article/the-beginners-guide-to-the-f1-constructors-championship.66nTfWSqrUYv3bnbosPkHV",
  ),
  munich: cite(
    "Manchester United · Munich Remembered",
    "https://www.manutd.com/en/club/history/munich-remembered",
  ),
  munichPress: cite(
    "Manchester Guardian · February 1958 coverage",
    "https://www.theguardian.com/football/from-the-archive-blog/2018/feb/05/munich-air-disaster-crash-manchester-united-busby-1958",
  ),
  programme: cite(
    "Manchester United · the 19 February 1958 programme",
    "https://www.manutd.com/en/news/1958-man-utd-programme-of-first-match-after-munich-air-disaster-is-now-available-to-view-digitally",
  ),
  clock: cite(
    "Geograph · David Dixon’s note on the memorial",
    "https://www.geograph.org.uk/photo/5671544",
  ),
  wembley: cite(
    "UEFA · 1967/68 European Cup account",
    "https://www.uefa.com/uefachampionsleague/news/0253-0d7b1dd79a73-74a6f12936f7-1000%E2%80%931967-68-charlton-leads-united-charge/",
  ),
  eusebio: cite(
    "UEFA · Eusébio remembers the 1968 final, 2005",
    "https://www.uefa.com/uefachampionsleague/news/01ad-0e6d0e25eb1b-e82317a0d40b-1000--eusebio-praise-for-united-hero/",
  ),
  stepney: cite(
    "The Guardian · Alex Stepney’s recollection, 2014",
    "https://www.theguardian.com/football/blog/2014/jan/05/eusebio-manchester-united-benfica-alex-stepney",
  ),
  monza1976: cite(
    "Motor Sport · Denis Jenkinson’s Monza report, 1976",
    "https://www.motorsportmagazine.com/archive/article/october-1976/23/italian-grand-prix-10/",
  ),
  fuji: cite(
    "Motor Sport · Fuji race report, December 1976",
    "https://www.motorsportmagazine.com/archive/article/december-1976/34/japanese-grand-prix-4/",
  ),
  constructors1976: cite(
    "Formula 1 · 1976 constructors",
    "https://www.formula1.com/en/results/1976/team",
  ),
  ferrari1976: cite(
    "Formula 1 · Ferrari’s points by race in 1976",
    "https://www.formula1.com/en/results/1976/team/Ferrari",
  ),
  drivers1976: cite(
    "Formula 1 · 1976 drivers",
    "https://www.formula1.com/en/results/1976/drivers",
  ),
  league1993: cite(
    "Premier League · the 1992/93 title race",
    "https://www.premierleague.com/en/news/58731",
  ),
  cole: cite(
    "Premier League · Cole’s title decider",
    "https://www.premierleague.com/en/news/1213404/final-day-title-deciders-cole-rescues-man-utd-after-scare",
  ),
  oldTraffordReport: cite(
    "The Independent · Glenn Moore, 17 May 1999",
    "https://www.independent.co.uk/sport/football-cole-brings-united-fifth-title-1094053.html",
  ),
  barcelona: cite(
    "Manchester United · the final in Barcelona",
    "https://www.manutd.com/en/news/glory-days-how-man-utd-won-champions-league-final-in-1999",
  ),
  monacoQualifying: cite(
    "Autosport · Monaco qualifying, 15 May 1999",
    "https://www.autosport.com/f1/news/qualifying-hakkinen-snatches-pole-5051189/5051189/",
  ),
  monacoPits: cite(
    "Formula 1 · Monaco pit stops, 1999",
    "https://www.formula1.com/en/results/1999/races/690/monaco/pit-stop-summary",
  ),
  monacoPress: cite(
    "Autosport · Monaco podium press conference, 16 May 1999",
    "https://www.autosport.com/f1/news/post-race-press-conference-5051431/5051431/",
  ),
  salo: cite(
    "Formula 1 · Mika Salo interview on Hockenheim",
    "https://www.formula1.com/en/latest/article/sunday-conversation-mika-salo-on-missing-out-on-that-gp-victory-in-germany.3WBSZVhsQMUosYaqci28Ao",
  ),
  oral1999: cite(
    "Formula 1 · 1999 oral history, part two",
    "https://www.formula1.com/en/latest/article/1999-oral-history-part-2-irvine-steps-forward-underdogs-jordan-put-up-a.1IkpYSi4cZI469Pe9ghEfE",
  ),
  suzuka1999: cite(
    "Formula 1 · 1999 Japanese GP classification",
    "https://www.formula1.com/en/results/1999/races/702/japan/race-result",
  ),
  drivers1999: cite(
    "Formula 1 · 1999 drivers",
    "https://www.formula1.com/en/results/1999/drivers",
  ),
  constructors1999: cite(
    "Formula 1 · 1999 constructors",
    "https://www.formula1.com/en/results/1999/team",
  ),
  suzuka2000: cite(
    "Atlas F1 · Pablo Elizalde’s report from Suzuka, 2000",
    "https://atlasf1.autosport.com/2000/jpn/elizalde.html",
  ),
  results2000: cite(
    "Formula 1 · 2000 race results",
    "https://www.formula1.com/en/results/2000/races",
  ),
  schumacher2000: cite(
    "Autosport · Schumacher remembers Suzuka",
    "https://www.autosport.com/f1/news/race-of-my-life-michael-schumacher-on-the-2000-japanese-gp-4982378/4982378/",
  ),
  vodafone: cite(
    "Vodafone · sponsorship announcement, May 2001",
    "https://www.investegate.co.uk/announcement/rns/vodafone-group--vod/sponsorship-of-ferrari-/240456",
  ),
  sponsorPress: cite(
    "Autosport · Ferrari and Vodafone, May 2001",
    "https://www.autosport.com/f1/news/ferrari-join-forces-with-vodafone-5056945/5056945/",
  ),
  fandom: cite(
    "The Guardian · Maurice Hamilton at the Spanish GP, May 2003",
    "https://www.theguardian.com/sport/2003/may/04/formulaone.formulaone2003",
  ),
  brawn: cite(
    "Autosport · Brawn’s remarks to the Daily Mirror, June 2003",
    "https://www.autosport.com/f1/news/grapevine-schumacher-inspired-by-manchester-united-5054603/5054603/",
  ),
  league2003: cite(
    "Premier League · the 2002/03 title race",
    "https://www.premierleague.com/en/news/59015",
  ),
  highbury: cite(
    "UEFA · Highbury match report, April 2003",
    "https://www.uefa.com/news-media/news/0190-0f8fbcad8519-8f7eb76fa903-1000--england-round-up-four-goal-thriller-leaves-title-in-balance/",
  ),
  f12003: cite(
    "Formula 1 · 2003 race results",
    "https://www.formula1.com/en/results/2003/races",
  ),
  standings2003: cite(
    "Formula 1 · 2003 drivers",
    "https://www.formula1.com/en/results/2003/drivers",
  ),
  constructors2003: cite(
    "Formula 1 · 2003 constructors",
    "https://www.formula1.com/en/results/2003/team",
  ),
  league2004: cite(
    "Premier League · 2003/04 season",
    "https://www.premierleague.com/en/news/693629",
  ),
  cup2004: cite(
    "Manchester United · the 2004 FA Cup final",
    "https://www.manutd.com/en/news/glory-days-how-manchester-united-defeated-millwall-to-win-the-2004-fa-cup",
  ),
  constructors2004: cite(
    "Formula 1 · 2004 constructors",
    "https://www.formula1.com/en/results/2004/team",
  ),
  brazil2008: cite(
    "Formula 1 · Brazilian GP classification, 2008",
    "https://www.formula1.com/en/results/2008/races/842/brazil/race-result",
  ),
  drivers2008: cite(
    "Formula 1 · 2008 drivers’ standings",
    "https://www.formula1.com/en/results/2008/drivers",
  ),
  constructors2008: cite(
    "Formula 1 · 2008 constructors’ standings",
    "https://www.formula1.com/en/results/2008/team",
  ),
  scoring2008: cite(
    "FIA · 2008 Sporting Regulations, articles 6–7",
    "https://argent.fia.com/web/fia-public.nsf/16A57B4C6E078BC7C12573FB00429D39/%24FILE/1-2008%20F1%20SPORTING%20REGULATIONS%2022-02-2008.pdf?Openelement=#page=3",
  ),
  brazilPress: cite(
    "Autosport · Brazilian GP broadcast interviews, November 2008",
    "https://www.autosport.com/f1/news/post-race-press-conference-brazil-4425231/4425231/",
  ),
  glock: cite(
    "Autosport · Toyota’s post-race statements",
    "https://www.autosport.com/f1/news/brazil-sunday-quotes-toyota-4425256/4425256/",
  ),
  saoPaulo: cite(
    "The Guardian · Tom Phillips reporting from São Paulo",
    "https://www.theguardian.com/sport/2008/nov/04/3",
  ),
  villa2013: cite(
    "UEFA · title-clinching match report, April 2013",
    "https://www.uefa.com/news-media/news/0208-0e8463a79df7-818d1a9b0d3f-1000--van-persie-hat-trick-seals-united-s-20th-title/",
  ),
  monza2019: cite(
    "FIA · Leclerc’s 2019 Italian Grand Prix win",
    "https://www.fia.com/news/f1-leclerc-edges-epic-battle-hamilton-take-monza-victory",
  ),
  tyres2019: cite(
    "Pirelli · 2019 Italian GP tyre report",
    "https://press.pirelli.com/2019-italian-grand-prix---race/",
  ),
} satisfies Record<string, Citation>;
