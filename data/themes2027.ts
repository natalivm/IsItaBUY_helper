// The #themes route: the stocks Morgan Stanley's strategists name for 2027, by theme, from
// ZeroHedge's one-page summary of the 2027 Year-Ahead Outlook (Dec 24, 2026). `likes` and
// `doubts` are Morgan Stanley's names in the summary's order; `ai` is ZeroHedge's own column.
// Everything else the page shows (rating, group, RS, setup) is ours, joined on the ticker.
// Ratings and setups refresh with the price run; these lists only change by hand.
//
// theme_setups.py reads every quoted ticker out of the `likes` / `doubts` arrays.

export interface Theme {
  name: string;
  /** The figure the outlook hangs the theme on. */
  number: string;
  likes: string[];
  doubts: string[];
  ai: 'Yes' | 'No' | 'Partly';
}

export const THEMES: Theme[] = [
  { name: 'Powering AI', number: '38GW US power gap, 2026-28', ai: 'Yes',
    likes: ['BE', 'SEI', 'WULF', 'HUT', 'CIFR', 'RIOT'], doubts: [] },
  { name: 'Financing AI', number: '$5.1TN to build 2026-28 capacity; $350BN of chip debt in 2027', ai: 'Yes',
    likes: [], doubts: [] },
  { name: 'AI’s $1.6TN money trail', number: 'AI names drive 78% of 2027 S&P 500 earnings growth', ai: 'Yes',
    likes: ['NVDA', 'AVGO', 'SNPS', 'CDNS', 'GEV', 'VRT'], doubts: [] },
  { name: 'Enterprise AI', number: '$46-59BN US token spend over the next 12 months', ai: 'Yes',
    likes: ['MSFT', 'GOOGL', 'AMZN', 'SNOW', 'PANW', 'EQIX'], doubts: [] },
  { name: 'Distributed power', number: '120GW, $240BN on-site equipment market through 2029', ai: 'Yes',
    likes: ['BE', 'BWA', 'FTAI', 'INIO', 'BKR'], doubts: [] },
  { name: 'Agentic AI', number: '$30TN of consumer spending up for grabs', ai: 'Yes',
    likes: ['GOOGL', 'META', 'SHOP', 'W', 'ONON'], doubts: ['PLNT', 'GPI'] },
  { name: 'Software', number: 'Only 13% of enterprises expect to buy their AI', ai: 'Yes',
    likes: ['MSFT', 'PANW', 'CRWD', 'DDOG', 'SNOW', 'DOCN'], doubts: ['WDAY', 'ADBE', 'CRM', 'INTU', 'HUBS'] },
  { name: 'M&A and ECM', number: '$6.6TN of deals in 2027; AI is ~60% of ECM', ai: 'Partly',
    likes: ['WFC', 'SCGLY', 'CAIXY'], doubts: ['BAC', 'TFC'] },
  { name: 'Digital assets', number: '$34BN of tokenized assets, up from $5BN in early 2025', ai: 'No',
    likes: ['NDAQ', 'LDNXF', 'HOOD'], doubts: ['CRCL'] },
  { name: 'Defense', number: '$1.1TN of FY27 US funding vs. $1.5TN requested', ai: 'No',
    likes: ['FINMY', 'NOC', 'RTX', 'MHVIY', 'HANWHA'], doubts: ['GD', 'TXT'] },
  { name: 'Experiences', number: '$50 an hour for a concert, 10 cents for a stream', ai: 'Partly',
    likes: ['HLT', 'H', 'LYV', 'FWONK', 'TKO', 'DIS', 'CCL'], doubts: ['LVMUY', 'HESAF'] },
];

/** Named by Morgan Stanley with no US-traded line to price, so listed without a rating. */
export const UNRATED: Record<string, { name: string; why: string }> = {
  HANWHA: { name: 'Hanwha Aerospace', why: 'Trades only in Seoul (012450), so there is no US price to rate' },
};

/** Every ticker the themes name, once. */
export const THEME_TICKERS = [...new Set(THEMES.flatMap(t => [...t.likes, ...t.doubts]))];
