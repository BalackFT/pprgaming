---
image: "/images/posts/wow-forever-hidden-talents-improved-serpent-sting-off-screen-bug.webp"
imageAlt: "Official World of Warcraft: Forever logo in a bronze and blue emblem over a faded teal map of Azeroth"
imageCredit: "Image: Blizzard Entertainment"
title: "WoW Forever still has removed talents hidden off-screen, and a macro can buy them on live servers two days before raids open"
description: "YouTuber Dave on Dev showed that WoW: Forever's removed Improved Serpent Sting and duplicate copies of Lightning Reflexes and Holy Specialization still sit in the talent trees, pushed off-screen, and a macro can buy them on live servers. Blizzard hasn't commented, and it's an exploit."
date: 2026-12-07T12:29:00-05:00
category: news
tags: [world of warcraft, wow forever, blizzard, mmorpg, talents, bug]
games: ["world-of-warcraft"]
starCitizen: false
sources:
  - { name: "Wowhead - Removed and hidden talents can be activated on WoW: Forever", url: "https://www.wowhead.com/forever/news/removed-and-hidden-talents-can-be-activated-on-wow-forever-according-to-dave-on-384119" }
  - { name: "PC Gamer - WoW: Forever has bugged talents tucked away off-screen", url: "https://www.pcgamer.com/games/world-of-warcraft/wow-forever-has-removed-bugged-talents-that-can-be-accessed-via-chat-commands-because-theyre-just-tucked-away-10-000-pixels-off-screen/" }
  - { name: "Blizzard US forums - [Bug / Exploit] Hidden talents still exist in game", url: "https://us.forums.blizzard.com/en/wow/t/bug-exploit-hidden-talents-still-exist-in-game-can-be-taken/2441758" }
  - { name: "Blizzard - WoW: Forever Hotfixes (December 4, 2026)", url: "https://worldofwarcraft.blizzard.com/en-us/news/24315281/wow-forever-hotfixes-december-4-2026" }
---
**Some talents Blizzard cut from World of Warcraft: Forever are still in the game.** YouTuber Dave on Dev posted a video on December 6 showing that the old Classic Hunter talent Improved Serpent Sting, which Forever removed from the visible tree, can still be bought on live servers with a macro. Hunters can also pick up a second copy of Lightning Reflexes, and Priests a second Holy Specialization. None of them show in the talent window, but the server accepts the points. It surfaced two days before Forever's global raid release on December 9, and we haven't found a public response from Blizzard yet.

## How it works

According to [Wowhead](https://www.wowhead.com/forever/news/removed-and-hidden-talents-can-be-activated-on-wow-forever-according-to-dave-on-384119), Dave meets the talent gate, then uses a macro to put all five points into Improved Serpent Sting. His unspent points drop, and the Serpent Sting tooltip changes to show the bonus. "You can put points in it, it goes to the server, it confirms it, and it shows up and it's affected in-game," he says in the video, as quoted by [PC Gamer](https://www.pcgamer.com/games/world-of-warcraft/wow-forever-has-removed-bugged-talents-that-can-be-accessed-via-chat-commands-because-theyre-just-tucked-away-10-000-pixels-off-screen/).

The talents were never really deleted. They're just placed far outside the talent window. A player in the [US bug report thread](https://us.forums.blizzard.com/en/wow/t/bug-exploit-hidden-talents-still-exist-in-game-can-be-taken/2441758) ran a read-only check of the talent node data and says each of the three stray nodes has one position value with an extra zero, which throws it way off-screen. That poster confirmed only those three nodes and said there could be others outside the range they checked. That's a player's finding, not Blizzard's.

Whether the duplicates actually stack, or are even worth the points, hasn't been shown by Blizzard or in the video, so we're not guessing. Blizzard's most recent [Forever hotfix list](https://worldofwarcraft.blizzard.com/en-us/news/24315281/wow-forever-hotfixes-december-4-2026) is dated December 4 and doesn't cover this.

**Don't try it.** Wowhead calls it "very clearly a bug" and says Blizzard will "almost certainly take action" against players who use it, especially with raids about to open. Dave himself says it's "obviously not intended" and that he posted it so it would get fixed.

**PPR take:** This is the good version of a bug story. Someone found it, showed it in public, said don't do it, and asked Blizzard to fix it before it could matter in a raid. The bug itself is very old-school game dev: instead of pulling the talent out, it got pushed off the edge of the screen and left wired up to the server. Wowhead's comment section is going after Blizzard for it, and I get the frustration. But this one should be a quick fix. The real test is whether Blizzard gets a hotfix out before raid night on the 9th, or whether it ends up handing out suspensions after the fact. Our advice: leave your macros alone and spend your points where you can see them.
