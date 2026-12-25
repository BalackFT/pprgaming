---
image: "/images/posts/star-citizen-squadron-42-nvidia-amd-frame-generation-shadows-planet-tech-v5-ali-brown.webp"
imageAlt: "Official Squadron 42 key art from Cloud Imperium Games"
imageCredit: "Image: Cloud Imperium Games"
title: "CIG Graphics Lead Confirms NVIDIA and AMD Frame Generation for Squadron 42, Coming to Star Citizen After Launch"
description: "In a Christmas Day Ask The Devs run on Spectrum, CIG's Ali Brown confirmed native NVIDIA and AMD frame generation for Squadron 42 and later Star Citizen, clarified third-party frame-gen tools, and explained lighting and Planet Tech V5 fixes."
date: 2026-12-25T12:45:00-05:00
category: star-citizen
tags: [star-citizen, squadron-42, frame-generation, planet-tech-v5, alpha-5-0, spectrum]
sources:
  - { name: "RSI Spectrum (Ask The Devs) - ABrown.CIG on Frame Generation and Lossless Scaling", url: "https://robertsspaceindustries.com/spectrum/community/SC/forum/50259/thread/is-frame-generation-lossless-scaling-lsfg-vk-allow/9332532" }
  - { name: "RSI Spectrum (Ask The Devs) - ABrown.CIG on Ray Traced Shadows in Squadron 42", url: "https://robertsspaceindustries.com/spectrum/community/SC/forum/50259/thread/ray-traced-shadows-in-squadron-42/9332511" }
  - { name: "RSI Spectrum (Ask The Devs) - ABrown.CIG on Shadow Budgets and Light Sources", url: "https://robertsspaceindustries.com/spectrum/community/SC/forum/50259/thread/ray-traced-shadows-in-squadron-42/9332555" }
  - { name: "RSI Spectrum (Ask The Devs) - ABrown.CIG on Planet Tech V5 Pop-In and Virtual Terrain", url: "https://robertsspaceindustries.com/spectrum/community/SC/forum/50259/thread/pop-in-s-issue/9332497" }
---

Cloud Imperium Games graphics lead Ali Brown (`ABrown.CIG`) spent part of Christmas morning answering technical questions in Spectrum's *Ask The Devs* forum, dropping a clear update on frame generation for both **Squadron 42** and **Star Citizen** alongside detailed breakdowns of lighting work and Alpha 5.0's Planet Tech V5 terrain.

As always with *Ask The Devs* threads, Brown's replies reflect current engineering work and plans rather than formal patch announcements, but they give players a direct look at where StarEngine's graphics pipeline stands heading into 2027.

## Native Frame Generation and Third-Party Tools

The biggest takeaway came in a [thread asking whether Lossless Scaling on Windows and `lsfg-vk` on Linux are allowed](https://robertsspaceindustries.com/spectrum/community/SC/forum/50259/thread/is-frame-generation-lossless-scaling-lsfg-vk-allow/9332532) in Star Citizen. Brown gave a plain answer on third-party tools and then confirmed CIG's native plans:

> "Yep. We don’t really investigate or spend time worrying about 3rd party overlays/layers etc, so long as they don’t trigger EAC and on the understanding we won’t offer any support for them. We have frame generation support for NVidia and AMD on Squadron 42 and this will make its way to SC after S42 releases."

With [Squadron 42 scheduled to launch June 30, 2027 on PC](/news/squadron-42-release-date-june-30-2027/), that puts native NVIDIA and AMD frame generation in Squadron 42 first before rolling over to the Persistent Universe afterward. In the meantime, players experimenting with Lossless Scaling or Linux Vulkan layers have a developer's confirmation that CIG isn't policing third-party frame-gen overlays as long as Easy Anti-Cheat stays happy.

## Fixing "Flat" Shadows in Squadron 42

Brown also jumped into a [thread about small objects looking flat or floaty in Squadron 42's Manchester community gameplay footage](https://robertsspaceindustries.com/spectrum/community/SC/forum/50259/thread/ray-traced-shadows-in-squadron-42/9332511). The poster asked whether CIG planned to add ray-traced shadows alongside Squadron 42's ray-traced global illumination (GI).

Brown said the team is "acutely aware" of the issue, but explained it does not require ray-traced shadows to fix—"just good old fashioned shadow maps and contact shadows should be doing the heavy lifting here." Complex artist light setups had been hitting CIG's shadow-system limits, leaving certain lights unshadowed, and Brown noted that even a single unshadowed light can hurt the subtlety of bounced light and occlusion from GI. Since the Manchester playtest, he said CIG has made "significant progress" by optimizing shadow filtering and masking and improving static shadows for non-moving parts of a scene.

When another backer asked about letting high-end GPUs toggle shadows on for every light, [Brown explained](https://robertsspaceindustries.com/spectrum/community/SC/forum/50259/thread/ray-traced-shadows-in-squadron-42/9332555) that overfilling the shadow texture drops shadow resolution and can make the net result worse—so the team is focused on improving quality cost-effectively across specs rather than throwing raw GPU power at the problem.

## Why Planet Tech V5 Pop-In Looks Different on Nyx I

Finally, in a [thread on Alpha 5.0 pop-in](https://robertsspaceindustries.com/spectrum/community/SC/forum/50259/thread/pop-in-s-issue/9332497), Brown reminded players that many bugs from early PTU builds were fixed before LIVE, with stability taking priority near release, and confirmed that virtual terrain is indeed the foundation of Planet Tech V5 and Nyx I.

He explained that Planet Tech V4 had almost no distant representation for trees or rocks, so they simply appeared out of nowhere in sparser scenes. V5 gives everything a distant representation—letting artists drop a new tree species into the editor and immediately create forests visible from space with no baking—using octahedral imposters and parallax occlusion mapping at long range. Those approximations still need careful tuning, and lower graphics settings swap to them closer to the camera, making transitions more noticeable. Brown added in a follow-up reply that volumetric clouds are likewise dependent on denoising ("your GPU would melt if we weren't using one!"), and that the team will keep balancing and refining V5 as Nyx I settles in.

## The PPR Take

Props to Ali Brown for hopping on Spectrum on Christmas morning to give backers straight engineering answers instead of marketing fluff. Two things jump right off the page here. First, hearing directly that native NVIDIA and AMD frame generation is already built into Squadron 42—and queued for Star Citizen after June 30, 2027—is huge for anyone flying heavy landing zones or dense Nyx I forests, and clearing the air on Lossless Scaling removes a real headache for players worried about Easy Anti-Cheat. Second, the honest breakdown of Squadron 42's shadow budgets and Planet Tech V5's distant imposters is exactly the kind of transparency backers want. Alpha 5.0's Nyx I looks incredible, and knowing the graphics team is actively tuning the rough edges—without demanding a $2,000 GPU as the only fix—is a good sign heading into 2027.
