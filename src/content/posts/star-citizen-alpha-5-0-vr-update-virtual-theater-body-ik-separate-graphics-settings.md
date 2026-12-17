---
image: "/images/posts/star-citizen-alpha-5-0-vr-update-virtual-theater-body-ik-separate-graphics-settings.webp"
imageAlt: "Official Star Citizen render of a soldier in gold-and-black armor holding a rifle in front of a sleek brown ship on a dusty landing pad, cropped and lightly edited by PPR"
imageCredit: "Image: Cloud Imperium Games"
title: "Star Citizen Alpha 5.0's VR update adds a Virtual Theater, a new body IK system and separate VR graphics settings, per CIG's Silvan"
description: "Silvan-CIG posted the Alpha 5.0 VR changelog on Spectrum: a Virtual Theater mode with seven environments, VR settings split from desktop, rewritten LOD and culling, a body that follows your real head, more UI in 3D, and a long list of fixes. Foveated rendering didn't make it this year."
date: 2026-12-17T16:45:00-05:00
category: star-citizen
tags: [star-citizen, alpha 5.0, ptu, vr, virtual reality, devtracker]
starCitizen: true
sources:
  - { name: "RSI Spectrum — Silvan-CIG: Star Citizen VR Support - Experimental Release - Alpha 5.0 Update", url: "https://robertsspaceindustries.com/spectrum/community/SC/forum/3/thread/star-citizen-vr-support-alpha-5-0-update" }
  - { name: "RSI Spectrum — Alpha 5.0 RC1 PTU Patch Notes 13459838", url: "https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/all-waves-star-citizen-alpha-5-0-ptu-patch-notes-3" }
  - { name: "RSI Devtracker", url: "https://robertsspaceindustries.com/en/community/devtracker" }
---
**VR pilots, 5.0 has something big for you.** CIG's **Silvan-CIG** posted the [Alpha 5.0 VR update](https://robertsspaceindustries.com/spectrum/community/SC/forum/3/thread/star-citizen-vr-support-alpha-5-0-update) on Spectrum today at about 2:30 PM ET, and it also shows on the [RSI Devtracker](https://robertsspaceindustries.com/en/community/devtracker). He calls it "our biggest VR update yet." VR is still an experimental feature, and 5.0 itself is on the PTU right now, with [Release Candidate 1](https://robertsspaceindustries.com/spectrum/community/SC/forum/190048/thread/all-waves-star-citizen-alpha-5-0-ptu-patch-notes-3) (build 13459838) out to all backers. Our [patch tracker](/star-citizen/current-patch/) has the rest of what's in that build. Anything on the PTU can still change before it goes Live.

## Virtual Theater Mode

This one's new. Theater Mode puts the flat game on a virtual cinema screen inside your headset. It comes with seven environments (Black, Stars, Aurora, Day and Night, Underwater, Orbit and Storm, and Silvan says there are "a few surprises"), plus ambilight and floor reflections, an optional 3D image, and settings for screen size, distance, height and curvature. The screen can stay around you or follow wherever you look. You toggle it in game with **Left Alt + Numpad 5**, and there's a new "Move Theater Mode Screen (Hold)" keybind, unbound by default.

## Separate VR Graphics and Better Distance Detail

VR now has its own graphics settings. They start as a copy of your desktop settings, and a "Copy Desktop Graphics Settings" button at the bottom of the Graphics tab copies them over again. LOD and culling for VR were rewritten to match desktop detail, which means a lot more long-distance detail.

That has a price. Silvan warns it "seriously increases CPU cost" compared with 4.10.3 when Object Detail is on High or above. He saw roughly 25% more CPU and 15% more GPU cost in Orison on Very High. Medium is about where 4.10.3 was, so that's the setting to drop if your frames tank.

## A Body That Follows Your Head

The new body IK system means your upper body, arms and weapon now lean, duck and peek with you. Move more than about 30 cm and your character steps after you. Because of that, the head boundary grows from 0.5 m to 2 m. Your helmet flashlight now points where you look, and other players can see your head turn.

## More 3D UI, Comfort and Fixes

Selection wheels, weapon customization cards, the medgun, the salvage repair UI and the character customizer all work in 3D now. Lens flares, visor frost and raindrops render in VR. Head bobbing and camera shake are off, and depth of field becomes a slider. The bug list covers missed button presses, the tiny missile lock UI, crashes with some OpenXR runtimes and more. If you use custom cvars, the `g_headtracking_hmd_` prefix is now `g_vr_`, so check your user.cfg.

## What's Next

Silvan says the whole UI is now ported to 3D and the major VR issues on CIG's list are resolved. Foveated rendering didn't make it in this year because it needs a big renderer rework, but he says it's still high on the priority list. More VR updates are planned for 2027.

## The PPR Take

This is a lot more than a tweak list. Theater Mode alone changes who VR is for. If you've got a headset but don't want full VR for a long session, you can still sit in front of a giant screen out on an orbit or in a storm, and I think that's going to pull in folks who never bothered with the experimental toggle. The body IK is the one I'm most curious about, because a flashlight that finally points where you look is the kind of small thing that makes the 'verse feel real. BUT go in with eyes open on performance. Silvan was upfront that High Object Detail costs real CPU, so start on Medium and work up. If you're on the PTU with a headset, drop your feedback in his thread. He says he's reading everything. o7
