---
image: "/images/posts/starfield-starlight-ray-tracing-beta-mod-spotlight.webp"
imageAlt: "Starlight - Starfield Ray Tracing promo banner: the words STARLIGHT, Starfield Ray Tracing and Reflections, Lighting, Shadows in white on a dark background, with orange light streaks reflected on a glossy floor"
imageCredit: "Image: JerKnuts via Nexus Mods"
title: "Starfield mod spotlight: Starlight adds real-time ray-traced reflections, shadows and lighting in an experimental beta"
description: "JerKnuts's free Starlight mod for Starfield on PC adds real-time ray tracing: soft sun shadows, ray-traced lamp and flashlight shadows, reflections on floors, metal, water and glass, and bounce lighting. It's an experimental beta, tested only on NVIDIA cards, and needs SFSE and Address Library on game version 1.16.244."
date: 2026-12-23T09:35:00-05:00
author: "Ron Carter Jr."
category: industry
games: ["starfield"]
tags: [starfield, mods, mod spotlight, bethesda, nexus mods, pc, ray tracing]
series: "starfield-mod-spotlight"
mod: "Starlight - Starfield Ray Tracing"
modAuthor: "JerKnuts"
sources:
  - { name: "Nexus Mods — Starlight - Starfield Ray Tracing by JerKnuts", url: "https://www.nexusmods.com/starfield/mods/19006" }
---

**Starfield never shipped with ray tracing....and a modder just went and added it anyway.** **JerKnuts** put up **[Starlight - Starfield Ray Tracing](https://www.nexusmods.com/starfield/mods/19006)** on Nexus Mods on December 17, with version **0.53.4-BETA** following on December 21. It's free, it's PC only, and the author is upfront that it's an experimental beta.

**What It Does.** According to the [mod page](https://www.nexusmods.com/starfield/mods/19006), Starlight is real-time ray tracing for Starfield. Shadows land where objects really are, reflections show what is really there, even off screen, and light bounces off colored surfaces into the room around them. Here's what it adds:

- **Shadows:** soft sun shadows, ray-traced shadows from lamps and your flashlight (the game's fill lamps cast shadows now too), and shadows from characters and their gear.
- **Reflections:** floors, metal, water and glass reflect the real scene, including what's behind you and off screen, instead of the game's pre-made pictures. Glass also gets refraction.
- **Bounce Lighting:** light bounces around rooms and picks up the color of what it hits, and glowing screens and signs light their surroundings on High and Ultra.
- **DLSS Ray Reconstruction** on NVIDIA cards, with Frame Generation support. It's optional, and everything else works without it.
- **Quality levels** from Low to Ultra (Insane is available through the Numpad 9 key or the ini), a Reflection Amount setting, and an on/off switch for every effect. New installs start at Medium.

Press F8 at any time to turn the ray tracing off and compare with vanilla, and Alt+F11 runs a built-in benchmark of about 4.5 minutes that saves your frame rates.

**Before You Install.** It's PC only and it's free. You need Starfield 1.16.244 on Steam, because on any other version Starlight stays off, plus SFSE for 1.16.244 and Address Library for SFSE Plugins. You also need a graphics card with hardware ray tracing: NVIDIA RTX 20 series or newer, or AMD RX 6000 or newer. JerKnuts built it on an RTX 5080 and says only NVIDIA has been tested, while AMD has never been tested. OSF Settings 1.3.0 or newer is optional and gives you an in-game Starlight menu with preview pictures (press F10). Without it, the settings live under Settings, Gameplay Options, Starlight - Ray Tracing. For DLSS Ray Reconstruction, NVIDIA owners copy 11 files from NVIDIA's Streamline SDK 2.14.16 next to Starfield.exe, and every sl.*.dll has to come from the same version or the game crashes at start-up.

It's an experimental beta, so expect rough edges and a heavy load on your graphics card, and JerKnuts says it's not recommended for long play sessions yet. The known issues list includes long sessions getting finicky, some lights and shadows flickering or popping, yellow-tinted windows in some indoor and underwater places, character shadows stretching during fights, wrong distant building shadows on Jemison, and blurry, slow photo mode. The 0.48.3 changelog also noted the game can still hang on a loading screen. JerKnuts is asking testers to send logs and benchmark results, and says AMD logs are worth a lot. The author also discloses that the plugin's code, documentation and mod page were written with Claude, with JerKnuts directing, testing and deciding what ships, and that there's no AI-generated art, textures, voices or audio in the mod. Starlight is open source under GPL-3.0.

**PPR Take:** Honestly, ray tracing in Starfield is something I figured we'd never see, so seeing a modder pull it off is pretty wild. Reflections that show what's behind you, flashlight shadows and light bouncing around a room would make those ship interiors and Neon nights look a lot better. But this is a beta, it hits your frame rate hard, and it's only been tested on NVIDIA....so I'd treat it like a tech demo for now. Try it, hit F8 to see the difference, and keep a backup save. If it keeps getting better, this could be a big one for PC players.
