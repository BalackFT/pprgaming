---
image: "/images/posts/star-citizen-alpha-5-0-ptu-13405004-referral-reward-vehicle-hockrow-mission-performance.webp"
imageAlt: "A Star Citizen guild contracts terminal with a large blue screen reading United Resource Workers, and an armored figure standing in the corridor to the left"
imageCredit: "Image: Cloud Imperium Games"
title: "Star Citizen Alpha 5.0 PTU build 13405004 adds a referral reward vehicle and a new Hockrow mission, puts Glacosite on the Nyx I surface, and rolls back an anti-cheat library"
description: "CIG pushed Alpha 5.0 PTU build 13405004 to all backers on December 10. The testing focus lists a special referral reward vehicle and a new Hockrow faction board mission, Tools stolen from Teach's, with a redacted reward. Glacosite and Feynmaline now sit on the Nyx I surface for ground vehicle mining, and CIG rolled back the anti-cheat library after some clients quit with error 30033."
date: 2026-12-11T07:47:00-05:00
category: star-citizen
tags: [star-citizen, alpha 5.0, ptu, patch notes, referral reward, hockrow, nyx, mining, anti-cheat]
starCitizen: true
sources:
  - { name: "RSI Spectrum - [All Waves] Star Citizen Alpha 5.0 PTU Patch Notes 13405004", url: "https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/star-citizen-alpha-5-0-ptu-patch-notes-20" }
  - { name: "RSI Spectrum - [All Waves] Star Citizen Alpha 5.0 PTU Patch Notes 13392454", url: "https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/star-citizen-alpha-5-0-ptu-patch-notes-9" }
  - { name: "RSI Status", url: "https://status.robertsspaceindustries.com/" }
  - { name: "PPRGaming - Alpha 5.0 PTU build 13392454", url: "https://pprgaming.com/news/star-citizen-alpha-5-0-ptu-13392454-anvil-auxilia-greycat-mfc-water-simulation-bricked-items/" }
  - { name: "PPRGaming - Star Citizen patch notes tracker", url: "https://pprgaming.com/star-citizen/current-patch/" }
---
**Another PTU build landed Thursday afternoon.** CIG posted [Alpha 5.0 PTU build 13405004](https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/star-citizen-alpha-5-0-ptu-patch-notes-20) on Spectrum at 3:19 PM ET on December 10, the day after [build 13392454](/news/star-citizen-alpha-5-0-ptu-13392454-anvil-auxilia-greycat-mfc-water-simulation-bricked-items/). It's still open to all backers, on the PTU channel, US only, with long-term persistence on. The testing settings are the same as the last build too: **reputation multipliers are 2x** and **claim timers are 4x faster**. Live is still Alpha 4.10.3 on the [RSI status page](https://status.robertsspaceindustries.com/). Every PTU build is on our [patch notes tracker](/star-citizen/current-patch/).

## Two new things in the testing focus

The testing focus at the top of the notes adds two lines that weren't in the previous build.

**A special referral reward vehicle.** CIG says players who have the referral rank will get to spawn it. The notes don't name the vehicle, so I'm not going to guess which one it is. If you've got that rank, it's in this build for you to pull out and try.

**A new mission: Tools stolen from Teach's.** It's on the Hockrow faction board, and the reward is listed as [Redacted]. CIG also says the reputation requirement for this redacted mission is disabled for this PTU release, so you don't have to grind Hockrow rep just to see it.

The Auxilia and the MFC are still gated the same way. The note says the top 50% of PTU players by play time so far in 5.0 PTU will have access to the Anvil Auxilia and the Greycat MFC.

## Nyx I surface mining, and a ground vehicle that was too easy to kill

Glacosite and Feynmaline now appear on the Nyx I surface for ground vehicle mining. CIG says both, along with Beryl and Aphorite, were being placed as rock fields and solid rock rather than as surface deposits. On top of that, surface mineable nodes on Nyx I now have to be fractured before they can be extracted, instead of being immediately extractable. So a ground mining stop on Nyx I is a two-step job now, crack it, then pull it.

The ground vehicle aiming and handling pass continues. CIG corrected the Anvil HM6 variants after several of them shipped with their body set to a critical part at 1 HP, which made them far too easy to destroy. If an HM6 felt like it fell apart from a scratch, that was the bug.

A few contract fixes sit next to those. The Bounty Hunters Guild was handing out blueprint rewards that did not belong to its missions, and those rewards are gone. Blueprint reward names no longer show placeholder text. Recover Cargo contracts now progress reliably after you arrive. Rayari contracts in Nyx now offer the Marok Pearl delivery instead of the Stanton intro delivery.

## The anti-cheat rollback, and a hangar that got bricked

Some players couldn't join the game. The client was quitting roughly a second after anti-cheat started and reporting error 30033. CIG rolled the anti-cheat library back to its previous version while this is investigated, and says the identity verification added yesterday remains in place.

The other fix a lot of people will feel: filling Starfarer refuelling pods with hydrogen no longer locks ship services into a processing state and bricks your persistent hangar.

On performance, CIG reduced the cost of planet terrain rendering, vegetation shading and vegetation shadows. Flying through cloud fields is cheaper, with a 10 to 30 percent gain on the most expensive path. Nyx I loads faster, and quantum travel to Nyx I no longer stalls on physics work. The launcher's shader cache generation now runs at lower priority and leaves two cores free, so it doesn't make the rest of the machine crawl, though generation may take longer on machines with few cores.

The [full patch notes](https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/star-citizen-alpha-5-0-ptu-patch-notes-20) have the rest, including Idris countermeasure changes, watchtower ladders, Levski hangar impounds and water effects from thrusters. More on the [Star Citizen hub](/category/star-citizen/).

**PPR take:** The referral reward vehicle is the line that made me stop. CIG put it in the testing focus and then didn't say what it is. That's fine for a PTU, but it means the people with the referral rank are the ones who get to find out, and everybody else is reading the same blank. I'm curious what shows up in that vehicle list. The Hockrow mission is the other new one, and turning off the rep requirement for this PTU is the right call for a test. You want people actually running "Tools stolen from Teach's," not bouncing off a rep gate before they see it.

The Nyx I mining change is smaller, but it changes the loop. If surface nodes have to be fractured first, ground mining isn't just drive up and extract anymore. And the HM6 fix matters if you were driving one of those variants that had 1 HP on the body. That's not a balance tweak, that's a vehicle that could be deleted by almost anything.

The anti-cheat rollback is the practical one. If your client was quitting a second after anti-cheat started, with error 30033, this build is CIG saying they're backing that library out while they look at it. I'd rather they roll it back than leave people stuck at the launcher. Luminalia is already running, so there's a holiday stretch to poke at the PTU and see whether that referral vehicle is worth the wait.
