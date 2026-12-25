export const SITE = {
  name: 'PPRGaming', full: 'Perpetual Realm Gaming', url: 'https://pprgaming.com',
  desc: 'Star Citizen news, updates, and opinions, plus other gaming news from the industry.',
  x: 'https://x.com/PPRGamers',
  adsenseClient: 'ca-pub-3437444286038579',
  adsenseAds: false, // flip to true once AdSense approves and ads can show
  rsiReferral: 'STAR-KRBQ-RNS9',
  amazonTag: 'pprgaming-20',
  supportUrl: 'https://ko-fi.com/pprgaming',
  book: {
    title: 'The Ashen Vampire: Rise of the Dockside Coven',
    author: 'J.R. Carter',
    genre: 'Dark fantasy with vampires',
    blurb: 'She woke with nothing but a name and an unbearable hunger. A dark fantasy of blood, covens, and a city that feeds on monsters.',
    price: '$2.99',
    url: 'https://www.amazon.com/dp/B0HNKJWQMQ',
    cover: '/images/ashen-vampire-cover.jpg',
  },
};
export const CATEGORIES = { 'star-citizen': 'Star Citizen', 'squadron-42': 'Squadron 42', 'screen': 'Screen', 'opinion': 'Opinion', 'releases': 'New Releases', 'industry': 'Industry' };
// Starfield Mod Spotlight series: a post belongs to it when its frontmatter has series: "starfield-mod-spotlight".
export const MOD_SERIES = 'starfield-mod-spotlight';
export const MOD_HUB = '/starfield/mod-spotlights/';
// Site-wide byline. Every story, guide and Roundup shows BYLINE.display and uses AUTHOR_LD in its JSON-LD (the post frontmatter `author` field is no longer shown).
export const BYLINE = { name: 'Ron Carter Jr.', title: 'Editor in Chief', display: 'Editor in Chief - Ron Carter Jr.', url: '/about/' };
export const authorLd = { '@type': 'Person', name: BYLINE.name, jobTitle: BYLINE.title, url: `${SITE.url}${BYLINE.url}` };
