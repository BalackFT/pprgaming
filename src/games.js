// Game pages (/games/ and /games/<slug>/). Data lives in src/data/games.json.
// A story attaches to a game by listing the game's slug in its frontmatter: games: ["crimson-desert"]
// Entries with a `hub` are the big existing hubs (Star Citizen, Squadron 42, GTA 6, Starfield): /games/ links to the hub instead of building a duplicate page.
import games from './data/games.json';
export const GAMES = games;
export const GAME_BY_SLUG = Object.fromEntries(games.map((g) => [g.slug, g]));
export const gameHref = (g) => g.hub ?? `/games/${g.slug}/`;
// Hubs that point at the game's own /games/<slug>/ page (Crimson Desert, Mortal Online 2) are still built there.
export const pageGames = () => games.filter((g) => !g.hub || g.hub === `/games/${g.slug}/`);
// Games a story is tagged with (unknown slugs are ignored with a build warning, so a typo never breaks the deploy).
export function gamesForPost(post) {
  return (post.data.games ?? []).map((s) => {
    const g = GAME_BY_SLUG[s];
    if (!g) console.warn(`[games] unknown game slug "${s}" in ${post.slug}`);
    return g;
  }).filter(Boolean);
}
export const storiesFor = (slug, posts) => posts.filter((p) => (p.data.games ?? []).includes(slug)).sort((a, b) => b.data.date - a.data.date);
