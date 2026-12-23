---
image: "/images/posts/star-citizen-alpha-5-0-client-hotfix-13486822-now-on-live-genesis-performance-cargo-crash.webp"
imageAlt: "Official Star Citizen Alpha 5.0 artwork showing a helmeted character lying prone on autumn leaves on a misty forest floor with sunbeams cutting through the trees, tightly cropped and lightly edited by PPRGaming"
imageCredit: "Image: Cloud Imperium Games, from the official Star Citizen Alpha 5.0 Patch Notes header"
title: "Star Citizen Alpha 5.0 client hotfix 13486822 reaches LIVE with Genesis performance and cargo crash fixes"
description: "Cloud Imperium Games moved the Alpha 5.0 client hotfix 13486822 to the LIVE channel on December 23 and closed the HOTFIX channel, bringing Genesis performance improvements and a cargo-box crash fix, while the matching DGS hotfix stays on select shards for testing."
date: 2026-12-23T19:05:00-05:00
category: star-citizen
tags: [star-citizen, alpha 5.0, hotfix, genesis, nyx, orison, patch notes, cloud imperium games]
starCitizen: true
games: ["star-citizen"]
sources:
  - { name: "RSI Spectrum - Star Citizen Alpha 5.0 LIVE - Hotfix Central (Updated 12.23.2026)", url: "https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/star-citizen-alpha-5-0-live-hotfix-central" }
  - { name: "RSI Comm-Link - Star Citizen Alpha 5.0 LIVE Patch Notes", url: "https://robertsspaceindustries.com/en/comm-link/Patch-Notes/21486-Star-Citizen-Alpha-50" }
  - { name: "RSI Status - Persistent Universe", url: "https://status.robertsspaceindustries.com/" }
  - { name: "PPRGaming - Star Citizen Patch Watch (LIVE and PTU Build Tracker)", url: "https://pprgaming.com/star-citizen/current-patch/" }
---

The Star Citizen Alpha 5.0 client hotfix **13486822** is now on the LIVE environment. Cloud Imperium Games updated its [Alpha 5.0 LIVE Hotfix Central thread](https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/star-citizen-alpha-5-0-live-hotfix-central) on Spectrum on December 23 to list the latest LIVE client CL as 13486822 and mark the HOTFIX channel as currently closed, so players no longer need to opt into a separate channel to get the client fixes.

This is the follow-up to [our earlier story on build 13486822 opening the HOTFIX channel](/news/star-citizen-alpha-5-0-hotfix-channel-opens-13486822-genesis-performance-cargo-crash-orison/). At that point the main LIVE environment was still on client and DGS build 13468618, and 13486822 was only available to players who switched their launcher to the optional HOTFIX channel.

## Client Hotfix Now On LIVE

RSI's update puts it plainly: "13486822 Client hotfix is now on the LIVE channel while we still test DGS/Hybrid fixes on select servers." That means the client-side changes in the build are reaching everyone on standard LIVE. The client fixes listed under the December 23 entry are:

- A fix for 1 client crash related to moving cargo boxes
- Further Genesis performance improvements from developer Will Hain
- A fix for low SQB G-resistance and missing crosshair or hitmarkers with the Luminalia event loadout

## Server Side Still In Testing

The server half of the build has not fully moved to LIVE. RSI still lists the latest LIVE DGS CL as **13468618**, with the note that the "13486822 DGS hotfix" is "on select shards for testing." So the dedicated game server fixes in 13486822 remain in testing rather than being rolled out across LIVE.

Those server-side items include 3 of the top DGS crash fixes along with a deadlock fix, a fix for Levski and service station social AI getting stuck cowering after witnessing a player forcibly respawn, and a fix for nested docking where trying to undock while the parent ship is landed makes all further undocking requests fail.

## Client And Server Fixes

Three more fixes are listed as client and server together, so part of each depends on the DGS side that is still being tested on select shards:

- Ships taking longer to exit Orison's atmosphere due to slow speed
- Blinding Hope's Data Drive in the Nyx Battaglia mission that cannot be inserted into the server box
- The Adagio Ship Salvage contract giving players the same location on each instance

## Where To Track Builds

We'll keep the LIVE and server build numbers current on our [Star Citizen Patch Watch](/star-citizen/current-patch/) page as RSI updates Hotfix Central, including when the 13486822 DGS hotfix moves beyond select shards.
