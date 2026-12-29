# PPRGaming (pprgaming.com)
Astro static site. New post = new Markdown file in `src/content/posts/` (copy an existing one for frontmatter). Config/monetization IDs: `src/site.js`. See DEPLOY.md and MONETIZATION.md.

## Game pages (/games/)

`/games/` lists every game we cover, and each game with its own page (`/games/<slug>/`) shows a short fact sheet plus an automatic list of our stories about it, newest first. Data lives in `src/data/games.json`; the helper is `src/games.js`.

**To attach a story to a game, add the game's slug to the story's frontmatter, next to `tags`:**

```yaml
tags: [crimson-desert, patch notes, pearl abyss]
games: ["crimson-desert"]      # one or more slugs, e.g. ["arc-raiders", "resident-evil"]
```

That is all that is needed. The story page then shows a "More <Game> coverage →" link, and the story appears on the game page after the next deploy. An unknown slug is ignored with a build warning (it never breaks the deploy). Slugs are listed in `src/data/games.json`.

Current game pages: 007-first-light, arc-raiders, call-of-duty-modern-warfare-4, crimson-desert, elder-scrolls-vi, fortnite, gran-turismo-7, mortal-kombat, mortal-online-2, overwatch, persona, phantom-blade-zero, resident-evil, runescape, world-of-warcraft. Existing hubs (star-citizen, squadron-42, gta-6, starfield) appear on `/games/` and link to their hubs; they do not get a second page, and their stories do not need the field.

**Adding a new game:** when a game has 2 or more stories (James, Dec 16, 2026) or James asks for it, add an entry to `src/data/games.json`: `slug`, `name`, `developer`, `publisher`, `platforms`, `released` (any of these may be left out if unsure), a one or two sentence neutral `blurb`, and `sources` (official pages) for the facts. Only state verifiable facts, no spoilers, nothing you are unsure about. Then set `games: ["<slug>"]` on its stories (back-fill older ones too).

## Byline

Every story, guide and the Daily Roundup shows **Editor in Chief - Ron Carter Jr.** (linked to /about/), and article JSON-LD uses a Person author (Ron Carter Jr., Editor in Chief, url /about/) with PPRGaming as the Organization publisher. This is set once in `src/site.js` (`BYLINE`, `authorLd`); the frontmatter `author` field is no longer displayed, so stories do not need it. "I've been backing Star Citizen since 2013." stays on the Star Citizen Beginner's Guide (James, Dec 25, 2026); it was removed from the About page on Dec 16, 2026 and stays off the homepage.

## Site search

Search uses [Pagefind](https://pagefind.app/) (static, no server). The build script is `astro build && pagefind --site dist`, so the index is rebuilt on every deploy; `npm run dev` has no search index (use `npm run build && npm run preview` to test it). The header search box submits to `/search/?q=...`. Pages are indexed from `<main>` (set in `src/layouts/Base.astro`); `/search/`, `/404/`, privacy, terms, contact and support are left out, and cards, ads, the newsletter box and sidebars are marked `data-pagefind-ignore` so results match real page text. `/search/` is `noindex` and not in the sitemap; the home page JSON-LD has a WebSite SearchAction pointing at it.

## Adding an image to a post

1. Use an official image only: RSI Comm-Link/press images for Star Citizen (credit `Image: Cloud Imperium Games`), or the publisher's press kit / store key art for other games (credit the publisher). Never use news-site or fan art. If nothing official fits, use an original generated illustration.
2. Convert it to WebP, max 1600px wide, and save it as `public/images/posts/<post-slug>.webp`:
   ```bash
   node -e 'require("sharp")("in.jpg").resize({width:1600,withoutEnlargement:true}).webp({quality:80}).toFile("public/images/posts/my-post.webp")'
   ```
3. Add to the post frontmatter:
   ```yaml
   image: "/images/posts/my-post.webp"
   imageAlt: "Short description of the image"
   imageCredit: "Image: Cloud Imperium Games"
   ```
All three fields are optional. Posts without an image get a gradient placeholder automatically. The image is used for the article hero, the card thumbnails, and og:image/twitter:image.

## Screenshot of the Day

Shots live in `src/content/shots/` as YAML files (one per shot). All shots appear newest-first at `/screenshots/`. Screenshot of the Day stays off the homepage (since Dec 12, 2026).

**Community shot from X (embedded, never re-hosted):** create `src/content/shots/YYYY-MM-DD-handle.yaml`:
```yaml
date: 2026-10-14
title: "Acid and Base MK V"
game: Star Citizen
source: x
url: https://x.com/LensNationX/status/2110161074398118212
handle: LensNationX
```

**Your own shot:** put the image in `public/images/shots/` (JPG/WebP, ~1920px wide, under ~500 KB), then:
```yaml
date: 2026-10-16
title: "Sunrise over Hurston"
game: Star Citizen
source: own
image: /images/shots/2026-10-16-hurston.jpg
alt: "A Constellation hovering above Lorville at sunrise"
credit: "@PPRGamers"
```
Commit and push to `main`; GitHub Actions redeploys automatically.
