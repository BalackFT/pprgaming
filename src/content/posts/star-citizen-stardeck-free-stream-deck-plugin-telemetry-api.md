---
image: "/images/posts/star-citizen-stardeck-stream-deck-plugin-telemetry-launch.webp"
imageAlt: "Official StarDeck art showing a lineup of Stream Deck devices, with a Stream Deck + in front displaying Star Citizen ship data such as boost, shields, gear and quantum travel, cropped by PPR"
imageCredit: "Image: Cloud Imperium Games"
title: "Star Citizen's free StarDeck plugin for Stream Deck is out, built on a new Telemetry API"
description: "RSI has released StarDeck, a free, open-source Stream Deck plugin built with Elgato and Corsair that shows live Star Citizen ship and player data and triggers in-game actions without changing keybinds. It runs on Star Citizen 5.0 and comes with a new Telemetry API and SDK for makers."
date: 2026-12-18T12:24:00-05:00
author: "Ron Carter Jr."
category: star-citizen
tags: [star citizen, stardeck, stream deck, elgato, corsair, telemetry, star citizen sdk, alpha 5.0, peripherals]
games: ["star-citizen"]
starCitizen: true
sources:
  - { name: "RSI on X - StarDeck is officially live! (Dec 18, 2026)", url: "https://x.com/RobertsSpaceInd/status/2133969243834069316" }
  - { name: "RSI Comm-Link - Introducing Telemetry & StarDeck", url: "https://robertsspaceindustries.com/comm-link/transmission/21500-Introducing-Telemetry-StarDeck" }
  - { name: "RSI Developers - StarDeck", url: "https://developers.robertsspaceindustries.com/resources/streamdeck/" }
  - { name: "RSI Developers - StarDeck Options and Requirements", url: "https://developers.robertsspaceindustries.com/resources/streamdeck/options/" }
  - { name: "RSI Developers - Star Citizen SDK 5.0", url: "https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/" }
  - { name: "Elgato Marketplace - StarDeck by Cloud Imperium Games", url: "https://marketplace.elgato.com/product/stardeck-ec239717-dbbe-4025-8c21-82dfd967f738" }
  - { name: "RSI Knowledge Base - StarDeck: Using Stream Deck With Star Citizen", url: "https://support.robertsspaceindustries.com/hc/en-us/articles/45890973872663-StarDeck-Using-Stream-Deck-With-Star-Citizen" }
  - { name: "GitHub - cig-oss/sc-stardeck-plugin", url: "https://github.com/cig-oss/sc-stardeck-plugin" }
---

RSI has officially released **StarDeck**, a free Star Citizen plugin for Elgato Stream Deck, built with Elgato and Corsair. [RSI announced it on X](https://x.com/RobertsSpaceInd/status/2133969243834069316) on December 18, and the details are in the [Introducing Telemetry & StarDeck Comm-Link](https://robertsspaceindustries.com/comm-link/transmission/21500-Introducing-Telemetry-StarDeck).

The release has two parts. The first is **Telemetry**, a new way for the game to share what's happening in your session with apps and devices on your desk, and to take simple commands back from them. The second is StarDeck itself, the Stream Deck plugin that shows off what Telemetry can do.

## What StarDeck Does

StarDeck keys show the live state of your ship and character, read straight from the running game. That includes power, shields, fuel, boost, landing gear, doors, the quantum drive, master mode, flight instruments and your CrimeStat. Pressing a key sends the action straight to the game, so there are no key bindings or macros to set up and your existing controls stay untouched. Combat actions are excluded from what outside apps can trigger.

On the Stream Deck + and Stream Deck + XL, the dials and touch strip become flight instruments, navigation and mission displays, a ship status panel and a game performance monitor.

StarDeck comes with a ready-made profile for each Stream Deck model, with pages for piloting, ship systems, on foot, social and emotes, mining, salvage and scanning. It follows what you're doing and switches to the right page when you sit in a pilot or gunner seat, step out on foot, or switch to mining or salvage. Every key can be customized, and you can build your own pages from more than 190 supported game actions.

## Supported Devices

StarDeck supports the whole Stream Deck family: Stream Deck XL, Stream Deck + XL, Stream Deck +, Stream Deck MK.2, Stream Deck Neo, Stream Deck Mini, and the CORSAIR GALLEON keyboard. Available features vary by device. RSI's [Knowledge Base article](https://support.robertsspaceindustries.com/hc/en-us/articles/45890973872663-StarDeck-Using-Stream-Deck-With-Star-Citizen) recommends the Stream Deck + and Stream Deck + XL, noting that other models are supported but not optimal for the setup.

## Requirements and Setup

According to [RSI's developer docs](https://developers.robertsspaceindustries.com/resources/streamdeck/options/), StarDeck needs Windows 10 or later, Stream Deck app 7.1 or later, and **Star Citizen 5.0.0** with the Telemetry service turned on. The Telemetry service is off by default.

To turn it on, open the game's Options, go to the Comms, FOIP, VR & Head Tracking tab, and set **Game Telemetry** and **Game Telemetry Actions** to Yes. A third option, Game Telemetry Debug Info, feeds the frame rate and performance views. The plugin is a free download from the [Elgato Marketplace](https://marketplace.elgato.com/product/stardeck-ec239717-dbbe-4025-8c21-82dfd967f738).

Everything stays on your PC. StarDeck talks only to the game running on the same machine, with no account and no online service, and no data is sent anywhere.

## Telemetry for Makers

RSI says Telemetry is also meant for the community's builders. External apps and hardware can read live game data, such as ship speed, fuel, shields, quantum travel progress and mission info, and trigger the same in-game actions a player triggers with a key, again leaving existing keybinds alone.

The game client hosts a local gRPC server that several apps can connect to at once, and it streams live game state 20 times per second. RSI says this opens the door to custom cockpit instruments, external MFDs, force feedback setups and entirely custom hardware. The [Telemetry SDK and documentation](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/) are available now, along with an open-source sample app, Telemetry Viewer. StarDeck itself is open source on [GitHub](https://github.com/cig-oss/sc-stardeck-plugin) as a reference implementation of the Telemetry API.

Players who hit problems are asked to report them on the Issue Council with "StarDeck" in the subject line, and to share feedback on Spectrum.
