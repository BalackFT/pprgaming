import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

// <lastmod> for every sitemap URL, from real content dates (never the build time).
const SITE_URL = 'https://pprgaming.com';
const POSTS_DIR = 'src/content/posts';
const SHOTS_DIR = 'src/content/shots';
// Merged-away stories: old URL -> new URL (with anchor). Astro writes a static redirect page for each (GitHub Pages can't send a real 301).
const REDIRECTS = JSON.parse(fs.readFileSync('src/data/redirects.json', 'utf8'));
const REDIRECT_PATHS = new Set(Object.keys(REDIRECTS));
// Posts with 'noindex: true' in frontmatter: robots noindex in the template, and left out of the sitemap here.
const noindexSlugs = new Set();

const frontmatter = (file) => (fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/) || [, ''])[1];
const field = (fm, key) => { const m = fm.match(new RegExp(`^${key}:\\s*["']?([^"'\\n#]+?)["']?\\s*$`, 'm')); return m ? m[1].trim() : null; };
const toDate = (v) => { if (!v) return null; const d = new Date(v); return isNaN(d) ? null : d; };

// Story slug -> { date, category }
const posts = new Map();
const gtaTags = /^tags:.*\b(gta-6|gta 6|gta vi|grand theft auto vi)\b/im;
const gtaDates = [];
const gameDates = new Map(); // game slug -> story dates (frontmatter `games: [...]`)
const allGameDates = [];
const screenDates = [];
const opinionDates = [];
const modDates = [];
for (const f of fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f))) {
  const fm = frontmatter(path.join(POSTS_DIR, f));
  if (/^noindex:\s*true/m.test(fm)) noindexSlugs.add(f.replace(/\.mdx?$/, ''));
  if (/^draft:\s*true/m.test(fm)) continue;
  const date = toDate(field(fm, 'updatedDate')) || toDate(field(fm, 'pubDate')) || toDate(field(fm, 'date'));
  if (date && (gtaTags.test(fm) || /^title:.*\b(gta\s?(6|vi)|grand theft auto\s?(6|vi))\b/im.test(fm))) gtaDates.push(date);
  if (date && field(fm, 'series') === 'starfield-mod-spotlight') modDates.push(date);
  if (date && field(fm, 'category') === 'opinion') opinionDates.push(date);
  if (date && (field(fm, 'category') === 'screen' || /^tags:.*\bscreen\b/im.test(fm))) screenDates.push(date);
  if (date) { const gm = fm.match(/^games:\s*\[(.*)\]/m); if (gm) for (const sl of gm[1].split(',').map((x) => x.replace(/["'\s]/g, '')).filter(Boolean)) { (gameDates.get(sl) ?? gameDates.set(sl, []).get(sl)).push(date); allGameDates.push(date); } }
  if (date) posts.set(f.replace(/\.mdx?$/, ''), { date, category: field(fm, 'category') });
}
const newest = (dates) => dates.filter(Boolean).reduce((a, b) => (!a || b > a ? b : a), null);
const allPosts = [...posts.values()];
const newestPost = newest(allPosts.map((p) => p.date));
const newestShot = newest(fs.readdirSync(SHOTS_DIR).filter((f) => /\.ya?ml$/.test(f))
  .map((f) => toDate(field(fs.readFileSync(path.join(SHOTS_DIR, f), 'utf8'), 'date'))));

// Static pages: last git commit date of the page file (skipped on shallow clones, where it would be wrong).
let gitOk = false;
try { gitOk = execSync('git rev-parse --is-shallow-repository', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() === 'false'; } catch {}
const gitDate = (...files) => {
  if (!gitOk) return null;
  try { return toDate(execSync(`git log -1 --format=%cI -- ${files.join(' ')}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()); } catch { return null; }
};
const STATIC = { about: ['src/pages/about.astro'], contact: ['src/pages/contact.astro'], privacy: ['src/pages/privacy.astro'],
  terms: ['src/pages/terms.astro'], support: ['src/pages/support.astro'], editorial: ['src/pages/editorial.astro'],
  gear: ['src/pages/gear.astro', 'src/gear.js'] };
const GTA_TIPS = ['src/pages/gta-6/tips.astro'];
const GUIDES = { '/star-citizen/beginners-guide/': ['src/pages/star-citizen/beginners-guide.astro'], '/star-citizen/current-patch/': ['src/pages/star-citizen/current-patch.astro'], '/gta-6/ps5-vs-ps5-pro/': ['src/pages/gta-6/ps5-vs-ps5-pro.astro'], '/gta-6/controls-accessibility/': ['src/pages/gta-6/controls-accessibility.astro'], '/gta-6/release-date/': ['src/pages/gta-6/release-date.astro'], '/gta-6/pc-release-date/': ['src/pages/gta-6/pc-release-date.astro'], '/gta-6/file-size/': ['src/pages/gta-6/file-size.astro'], '/squadron-42/': ['src/pages/squadron-42/index.astro'] };

function lastmodFor(url) {
  const p = new URL(url).pathname;
  let m;
  if ((m = p.match(/^\/news\/([^/]+)\/$/))) return posts.get(m[1])?.date ?? null;
  if (p === '/') return newestPost;
  if (p === '/news/') return newestPost;
  if (p === '/games/') return newest(allGameDates);
  if ((m = p.match(/^\/games\/([^/]+)\/$/))) return newest(gameDates.get(m[1]) ?? []);
  if (GUIDES[p]) return gitDate(...GUIDES[p]);
  if (p === '/gta-6/tips/') return gitDate(...GTA_TIPS);
  if (p === '/gta-6/') return newest(gtaDates);
  if (p === '/starfield/mod-spotlights/') return newest(modDates) || gitDate('src/pages/starfield/mod-spotlights.astro');
  if (p === '/screen/') return newest(screenDates) || gitDate('src/pages/screen/index.astro');
  if (p === '/opinion/') return newest(opinionDates) || gitDate('src/pages/opinion/index.astro');
  if ((m = p.match(/^\/category\/([^/]+)\/$/))) return newest(allPosts.filter((x) => x.category === m[1]).map((x) => x.date));
  if (p === '/screenshots/') return newestShot;
  if ((m = p.match(/^\/([^/]+)\/$/)) && STATIC[m[1]]) return gitDate(...STATIC[m[1]]);
  return null;
}

export default defineConfig({
  site: SITE_URL,
  redirects: REDIRECTS,
  integrations: [sitemap({
    filter: (page) => {
      const p = new URL(page).pathname;
      if (p === '/search/' || p === '/screenshots/' || REDIRECT_PATHS.has(p)) return false;
      const m = p.match(/^\/news\/([^/]+)\/$/);
      return !(m && noindexSlugs.has(m[1]));
    },
    serialize(item) {
      const d = lastmodFor(item.url);
      if (d) item.lastmod = d.toISOString(); else delete item.lastmod;
      return item;
    },
  })],
});
