# SC-REFERENCE.md: Star Citizen reference for captions

A working reference for captioning James's own Star Citizen screenshots (Drive folder "Squadron 42 - Star Citizen"). The core rule is to **name only what you can prove from the image plus a source.** If you can't prove it, leave it out of the caption. Don't swap in a guess or a vague stand-in.

Built Dec 4, 2026. Primary sources are RSI: the Galactapedia, the Ship Matrix JSON, and ship pages. starcitizen.tools is a secondary cross-check. Game data changes every patch, so re-check anything that looks out of date.

---

> **SHAPE FIRST, NEVER PAINT (James, Dec 4, 2026):** Always identify ships by matching their shape (silhouette, hull layout, engine placement, cockpit, wings, landing gear) against official RSI art. SC has many in-game paints that can go on any ship, so color and paint are never evidence of which ship it is. Paint colors listed below only describe how James's ships looked in specific shots.

## 1. How to identify before captioning (do this every time)

1. **Look at the full-resolution original**, not the X thumbnail. Get it from Drive. The files are 5120x1440 ultrawide with black side bars, so crop the ship, any text, and any structures, then zoom in.
2. **Read the text in the shot first.** It's the strongest evidence you'll get:
   - Ship names are often printed on the hull: "LIBERATOR" on the Anvil Liberator, "GOLEM" on the Drake Golem.
   - Stations have their name painted on the hull: "MIC-L5 MODERN ICARUS STATION".
   - Hangar walls carry the hangar brand, e.g. "AEROVIEW HANGARS".
   - Other readable text includes HUD and marker labels, the quantum target name, and the hangar or pad number.
3. **Read the scene clues** (section 2) to work out whether the ship is docked, in a hangar, on a pad, in quantum travel, mining, in an atmosphere, or in an asteroid field.
4. **Identify the ship by its silhouette** against official imagery:
   - Ship Matrix JSON: `https://robertsspaceindustries.com/ship-matrix/index`. It returns plain JSON, and each entry includes `media[0].images.store_large` (official art), `url` (the pledge page), `focus`, `length`, and `production_status`.
   - Pledge page: `https://robertsspaceindustries.com/pledge/ships/<slug>/<Name>`. These pages need JavaScript, so use the media URLs from the JSON instead.
   - Compare the hull outline, the number and placement of engines, the cockpit shape, the wings and fins, and the landing gear. **Paint and lighting don't count as evidence** (section 5).
   - Cross-check on starcitizen.tools, which has many in-game angles: `https://starcitizen.tools/<Ship_name>`.
   - Check James's recent shots (section 6). He flies the same ships a lot.
5. **Identify the place**:
   - Only name a place when there's readable signage, a landmark that can't be anything else (Lorville's "Central" tower, Orison's floating platforms, ArcCorp's city-covered surface, a named station hull), or James has said where it is.
   - Look the place up in the Galactapedia through the search API: `POST https://api.star-citizen.wiki/api/v2/galactapedia/search` with the body `{"query":"<name>"}`. It mirrors RSI Galactapedia text and returns `rsi_url`. The RSI Galactapedia pages themselves are JavaScript-rendered and come back empty on fetch.
   - Use the starcitizen.tools API for location lists: `https://starcitizen.tools/api.php?action=query&list=search&format=json&srsearch=<term>`.
   - RSI Starmap: `https://robertsspaceindustries.com/starmap` (needs a browser).
6. **Assign a confidence level**:
   - **Confirmed**: there's readable text, or a silhouette match plus a second clue. You may name it.
   - **Likely**: the silhouette matches but nothing else backs it up. Don't name it in the caption. Ask James, or describe the moment instead.
   - **Unknown**: don't name it.
7. **Write the caption** from what is clearly true: the ship (if confirmed), the place (if confirmed), and the action (docked, mining, in quantum, parked in a hangar). **Never describe a color as the hull's own color** unless neutral lighting shows it.
8. **Log the evidence** next to the caption in own-screenshot-posts.txt, e.g. `ID: Anvil Liberator (hull text) | docked (station docking arm)`.

Lessons from James's own edits:
- "Blue hull" became "Rocks everywhere..." because the blue was gas-cloud light on a pale hull.
- "that moon" became "that shadowed sun".
- "Now THAT is a big ship" became "...a big ship back there", because the ship in front was a small Drake Golem. The big one was the ship in the distance.

---

## 2. Clues you can read straight from a shot

| Clue | What it means |
|---|---|
| Thick armored arm or tube, often with yellow or black hazard bands, connecting the hull to a structure, with the ship hanging in space | **Docked at a station** (large-ship docking arm or collar). You can say "docked" or "at the station" even when you don't know which station. |
| Station structure with lit signs, neon brand billboards, and a painted designation such as `XXX-L# NAME STATION` | Rest & Relax **Lagrange rest stop** (HUR-, CRU-, ARC-, or MIC- plus L1 to L5). The painted name identifies it. |
| Enclosed room with flat grey floor markings, wall lights, numbered bay doors, and a branded wall (Aeroview, Revel & York, SELF-LAND, VFG) | **Personal hangar.** Per starcitizen.tools, Aeroview hangars exist only at New Babbage and Orison. Lorville, Area18, and the R&R stations use other brands. |
| Open-air square pad with painted markings and a numbered pad ID, sky or planet visible | **Landing pad** at an outpost, a city spaceport, or a station's external pad. |
| Ship sitting on landing gear on terrain | Landed on a planet or moon surface. Name the body only from HUD text or a landmark that can't be anything else. |
| Radial streaks of light all converging toward one point, with the ship centered in a tunnel-like blur | **Quantum travel.** That isn't a starfield, it's QT. |
| Thin beam from the ship to a rock, plus glowing sparks or a heated spot on the rock | **Mining laser** (Golem, Prospector, MOLE, ROC). |
| Thin beam to a wreck or hull panel, with debris pulled in | **Salvage** (Vulture, Reclaimer, Salvation, Fortune). |
| Rocks scattered all around, often inside colored gas | **Asteroid field.** In Stanton that's usually a Lagrange point cluster or the Aaron Halo or Yela belt. You can't tell which one from the rocks. |
| Curved planet horizon with a cloud layer below, and black space above | **In orbit**, not "over the clouds" in an atmosphere. |
| Haze, a colored sky, and clouds at the ship's level or above it | **In the atmosphere.** |
| A bright disc | It could be the star, a planet, or a moon. Don't call it a moon or the sun unless you're sure. Stanton's star looks white-yellow, and Pyro's flare star looks reddish-orange. |
| Smaller ships parked on top of a big ship's open deck | A **carrier**, e.g. the Anvil Liberator, which has an open-air vehicle deck. |

---

## 3. Stanton system (UEE, corporate-owned)

Galactapedia: https://robertsspaceindustries.com/galactapedia/article/RX3lKBA3dq-stanton-system

Stanton has one star and four planets, each owned by a megacorp. It's patrolled by private security.
| Body | Type and lore | Landing zone, orbital station | Visual traits |
|---|---|---|---|
| **Hurston (Stanton I)** [GP](https://robertsspaceindustries.com/galactapedia/article/0Qlx4dQnxL-hurston-stanton-i) | Hot, arid planet, closest to the star. Owned by Hurston Dynamics, with a polluted atmosphere. | **Lorville** [GP](https://robertsspaceindustries.com/galactapedia/article/Rw1ZlJNE36-lorville) (Teasa Spaceport). Orbital: **Everus Harbor** [GP](https://robertsspaceindustries.com/galactapedia/article/VgEEe9Zpjk-everus-harbor). | Brown and tan, hazy, smoggy. Lorville has the giant "Central" HQ tower that casts a permanent shadow. |
| Arial (1a) [GP](https://robertsspaceindustries.com/galactapedia/article/VlMNJMYzy4-arial-stanton-1a), Aberdeen (1b) [GP](https://robertsspaceindustries.com/galactapedia/article/0qanJarxqa-aberdeen-stanton-1b), Magda (1c) [GP](https://robertsspaceindustries.com/galactapedia/article/0qanJYxAG7-magda-stanton-1c), Ita (1d) [GP](https://robertsspaceindustries.com/galactapedia/article/bZkwADDA5d-ita-stanton-1d) | Hurston's moons. Magda has a nitrogen-methane atmosphere. Ita is dusty, with rock formations and craters. | Outposts only | Don't name a moon from color alone. Check HUD or marker text. |
| **Crusader (Stanton II)** [GP](https://robertsspaceindustries.com/galactapedia/article/VarZxj1Qav-crusader-stanton-ii) | Low-mass gas giant with a breathable upper atmosphere and a native biosphere. Owned by Crusader Industries. | **Orison** [GP](https://robertsspaceindustries.com/galactapedia/article/V7dgN8Pkrm-orison), a city of floating platforms in the clouds (August Dunlow Spaceport, Aeroview hangars). Orbital: **Seraphim Station**, which replaced Port Olisar in 3.20. | Pale cloud layers. Orison is built of platforms and latticework among clouds. |
| Cellin (2a) [GP](https://robertsspaceindustries.com/galactapedia/article/Rw1Z9yz1jJ-cellin-stanton-2a), Daymar (2b) [GP](https://robertsspaceindustries.com/galactapedia/article/VpMGDvX48N-daymar-stanton-2b), Yela (2c) [GP](https://robertsspaceindustries.com/galactapedia/article/bo1xJPgMNL-yela-stanton-2c) | Cellin is volcanic, with geysers. Daymar has the Daymar's Run canyon and the Daymar Rally. Yela is icy, cold, and ringed by asteroids. | **Grim HEX** [GP](https://robertsspaceindustries.com/galactapedia/article/0jGGDvYm93-green-imperial-housing-exchange-grim-hex), a criminal station in Yela's asteroid ring. | Yela is white and icy, with a visible asteroid ring. |
| **ArcCorp (Stanton III)** [GP](https://robertsspaceindustries.com/galactapedia/article/bBzpNY6ANd-arccorp-stanton-iii) | Most populous planet. Land is leased out, and almost the whole surface is city. | **Area18** [GP](https://robertsspaceindustries.com/galactapedia/article/bEz3N7zL66-area18) (Riker Memorial Spaceport). Orbital: **Baijini Point**, above Area18. | Fully built-up surface, glowing city lights. |
| Lyria (3a) [GP](https://robertsspaceindustries.com/galactapedia/article/RvlgwoxzpY-lyria-stanton-3a), Wala (3b) [GP](https://robertsspaceindustries.com/galactapedia/article/V3GqNknrr2-wala-stanton-3b) | Wala has blue-green crystal veins that are visible from orbit (per Galactapedia). | Outposts | |
| **microTech (Stanton IV)** [GP](https://robertsspaceindustries.com/galactapedia/article/VYL46xl5Z1-microtech-stanton-iv) | Outermost planet: ice, mountains, blizzards, and some tundra. Owned by microTech. | **New Babbage** [GP](https://robertsspaceindustries.com/galactapedia/article/Rw1Zl3vdW7-new-babbage) (Aeroview hangars). Orbital: **Port Tressler** [GP](https://robertsspaceindustries.com/galactapedia/article/0qaarZkZvq-port-tressler). | White and snowy. |
| Calliope (4a) [GP](https://robertsspaceindustries.com/galactapedia/article/Rz2PaqwwPM-calliope-stanton-4a), Clio (4b) [GP](https://robertsspaceindustries.com/galactapedia/article/01Ld63ezDB-clio-stanton-4b), Euterpe (4c) [GP](https://robertsspaceindustries.com/galactapedia/article/02kBNLWB33-euterpe-stanton-4c) | Calliope is cold and windy. Clio has liquid oceans and a **pink and teal sky** (per Galactapedia). Euterpe is the smallest moon, covered in ice sheets. | Outposts | |
| **Aaron Halo** [GP](https://robertsspaceindustries.com/galactapedia/article/bBzpN9A5w8-aaron-halo-stanton-belt-alpha) | Dense asteroid belt between Crusader and ArcCorp. Open mining claims. | | Rocks. Don't name it without a HUD marker. |

**Lagrange-point rest stops** are run by Rest & Relax [GP](https://robertsspaceindustries.com/galactapedia/article/VaZwe6zqEw-rest-and-relax). They're prefab stations with refuel, repair, shops, and hangars, and the name is painted on the hull. Per starcitizen.tools:
- **Hurston:** HUR-L1 Green Glade, HUR-L2 Faithful Dream, HUR-L3 Thundering Express, HUR-L4 Melodic Fields, HUR-L5 High Course
- **Crusader:** CRU-L1 Ambitious Dream, CRU-L4 Shallow Fields, CRU-L5 Beautiful Glen
- **ArcCorp:** ARC-L1 Wide Forest, ARC-L2 Lively Pathway, ARC-L3 Modern Express, ARC-L4 Faint Glen, ARC-L5 Yellow Core
- **microTech:** MIC-L1 Shallow Frontier, MIC-L2 Long Forest, MIC-L3 Endless Odyssey, MIC-L4 Red Crossroads, MIC-L5 Modern Icarus

Lagrange points hold asteroid clusters and debris, and many sit inside colored gas or dust clouds. **The cloud's tint changes the color of everything inside it**, ships and the station included. Several L-points look alike, so don't name one from cloud color. You need the painted station name or a HUD marker.

**Gateway stations** sit at jump points, e.g. "Pyro Gateway" on the Stanton side and "Stanton Gateway" on the Pyro side. They're named on signage.

---

## 4. Pyro system (unclaimed, lawless)

Galactapedia: https://robertsspaceindustries.com/galactapedia/article/0ODxJM917N-pyro-system

Pyro has a K-type **flare star**, five terrestrial planets, and one gas giant. Gangs run it (Rough & Ready, Headhunters, XenoThreat, and others). Unshielded ships take radiation damage. There's no UEE law.

| Body | Notes |
|---|---|
| Pyro I | Innermost planet. |
| **Monox (Pyro II)** [GP](https://robertsspaceindustries.com/galactapedia/article/0jGdgLEjqJ-monox-pyro-ii) | Temperate, but the atmosphere is carbon monoxide. Outlaws live there. **Checkmate Station** [GP](https://robertsspaceindustries.com/galactapedia/article/RPDeA41EZX-checkmate-station) sits at Monox L4 and is run by Rough & Ready. |
| **Bloom (Pyro III)** [GP](https://robertsspaceindustries.com/galactapedia/article/0KxjqgQdNY-bloom-pyro-iii) | Cold but habitable. It was Pyro's old mining hub, and its abandoned sites are now held by squatters. **Orbituary** station orbits it (Rough & Ready). |
| **Pyro V** [GP](https://robertsspaceindustries.com/galactapedia/article/RAXv9Yeqay-pyro-v) | Gas giant with a **green and yellow atmosphere**, mined for hydrogen. Moons: Ignis (5a) [GP](https://robertsspaceindustries.com/galactapedia/article/VgENxYYAzk-ignis-pyro-5a), Vatra, Adir, Fairo, Fuego, Vuur. Pyro IV was once a planet and is now Pyro V's outermost moon. Stations at its Lagrange points include Gaslight (L2) and Rat's Nest (L5). |
| **Terminus (Pyro VI)** [GP](https://robertsspaceindustries.com/galactapedia/article/RAXv9kpk5m-terminus-pyro-vi) | Outermost planet. **Ruin Station** [GP](https://robertsspaceindustries.com/galactapedia/article/RX3AzPdnw8-ruin-station) orbits it. It was once Pyrotechnic's MacEwan Station and is now a drug and black-market hub. |
| Akiro Cluster [GP](https://robertsspaceindustries.com/galactapedia/article/0dXpZY2Eed-akiro-cluster-pyro-cluster-alpha) | Dense asteroid cluster. |
| Other stations (starcitizen.tools) | Starlight Service Station, Patch City, Rod's Fuel 'N Supplies, Dudley & Daughters, Endgame, Megumi Refueling |

**Look**: harsher, redder or orange light from the flare star. Stations are rough and patched together and covered in gang graffiti. Don't assume Pyro from orange light alone, though. Gas clouds in Stanton can be orange too.

Other systems that may show up: **Nyx** [GP](https://robertsspaceindustries.com/galactapedia/article/0jGxP6kpG3-nyx-system), where **Levski** [GP](https://robertsspaceindustries.com/galactapedia/article/0dXQqBMAOp-levski) is the independent settlement on Delamar.

---

## 5. Visual effects that fool you

- **Gas-cloud and nebula tint.** Light passing through a cloud washes everything inside it in the cloud's color (teal, blue, orange, green). A pale grey hull reads bright blue inside a blue cloud. **Never call this the hull's color.** Example: the Dec 3 11:20 Liberator looked blue, and the same ship in neutral light on Dec 3 at 19:21 is pale grey-white.
- **Star color.** Stanton's light is white-yellow, and Pyro's flare star is redder. Hulls pick up the tint.
- **Atmospheric haze.** Hurston's smog, Aberdeen's yellow haze, and Crusader's clouds all shift colors and soften silhouettes.
- **Engine glow.** Most thrusters glow blue-white, and some (Drake's, for example) glow orange or red. That's exhaust, not paint. You can say "engines lit", but don't build an ID on it.
- **Quantum travel.** Light streaks and a tunnel blur, often with blue or purple fringing. These aren't stars streaking by in normal flight.
- **Shadow side.** Hulls in shadow look black even when they're painted light.
- **Lens flare and bloom.** A bright disc with spikes could be the star, a planet, or a light. Don't call it a moon.
- **Scale.** Ultrawide crops and depth fool you. A ship close to the camera can look huge, so check the matrix length: the Golem is 15.5 m, the Liberator 119 m.
- **Paints.** Owners use alternate liveries, so the same model can be white, black, red, or anything else. Identify by shape, not color.

---

## 6. Ships in James's recent screenshots (Nov 20 to Dec 3, 2026)

| Ship | Confidence | How to recognize it | Shots |
|---|---|---|---|
| **Anvil Liberator** (light carrier, 119 m, capital; flight-ready). [Pledge page](https://robertsspaceindustries.com/pledge/ships/liberator/Liberator), official art: https://media.robertsspaceindustries.com/lyrq3kgz50tfc/store_large.jpg | Confirmed. "LIBERATOR" is printed on the hull in the Dec 3 11:20 original. | Two long, slab-sided hull rails with an **open, flat vehicle deck** between them, where smaller ships park. Each rail ends in a **large round engine nacelle** at the back, which gives a twin-ring rear view. RSI art shows it in gunmetal and grey. James's reads pale grey-white in neutral light. | Dec 3 11:20 (docked, gas-cloud tint), Dec 3 15:20 (quantum, rear view), Dec 3 19:21 (asteroid field, neutral light). Very likely also Nov 30 17:36, Dec 1 11:38 and Dec 2 11:32 (twin round engines, open deck), and Dec 2 19:20 (darker red, black and beige paint). |
| **Drake Golem** (starter / light mining, 15.5 m, small) | Confirmed. "GOLEM" is printed on the hull (Dec 1 15:39). | Boxy, dark Drake industrial hull with hazard markings, a mining laser arm at the front, orange thruster glow, and tall rear landing struts. | Dec 1 15:39 (asteroid field, with a large unidentified ship far behind), Nov 30 19:34 (mining laser on a rock; same silhouette). The Nov 29 19:55 shot docked at MIC-L5 shows a similar rear view, so it's likely a Golem. |
| **Drake Marauder** (medium fighter, 20 m) | Confirmed by James (Dec 4). | Yellow-and-black paint in his shot. | Dec 1 19:34 (Aeroview hangar). |
| **New RSI Constellation** (the new Constellation line; James didn't name the exact variant, so don't name one) | Confirmed by James (Dec 4). | Dark grey with orange accent lines in his shot. | Dec 2 15:34 (orbit over a cloudy planet). |

Places confirmed from James's shots:
- **MIC-L5 Modern Icarus Station**: the name is painted on the hull in the Nov 29 19:55 shot.
- **An Aeroview hangar** in the Dec 1 19:34 shot, which means New Babbage or Orison. Which one is unknown.

---

## 7. Flyable ship lineup by manufacturer

From RSI's Ship Matrix JSON, pulled Dec 4, 2026: 231 flight-ready ships, plus 27 in concept that aren't listed here. The length is from the matrix. RSI's own numbers are occasionally off, so cross-check with starcitizen.tools.

### Manufacturer design language (a starting point, not proof)

- **Aegis**: angular, dark military look. Gladius has swept wings and one seat; Sabre is a flat stealth arrowhead; Vanguard has a long nose and a big cockpit up front; Hammerhead is a wide gunship bristling with turrets; Idris is a long frigate with a nose cannon; Reclaimer is a huge salvage ship with a claw arm.
- **Anvil**: rugged military-industrial. The Hornet is a blocky fighter with a top-mounted ball turret or radome; the Arrow is a slim, light fighter; Carrack is a big expedition ship with a tall bridge and a rear vehicle bay; Valkyrie is a dropship with side doors; Liberator is the carrier described in section 6; Pisces is a small snub carried by the Carrack.
- **Drake**: cheap, utilitarian, dark gunmetal with hazard stripes and orange glow. Cutlass is a mid-size boxy ship with a rear ramp; Caterpillar is a long chain of cargo modules; Vulture is a salvage ship with a salvage head; Corsair is an explorer with big wing guns; Buccaneer and Herald are small ships; Ironclad is a heavy freighter.
- **MISC**: smooth, curved, Xi'an-influenced shapes. Freelancer is a chunky hauler; Prospector is a small miner with an arm and side pods; Hull-series ships are a spine with cargo racks; Starfarer is a refueler with a big tank; Reliant flies in a vertical wing posture.
- **Origin**: sleek luxury design, often white. 100i, 300i, 600i, 890 Jump.
- **RSI**: classic RSI look. Aurora is a small starter; Constellation is a mid-size ship with a forward cockpit and twin engines; Polaris is a corvette; Perseus is a heavy gunship; Galaxy is modular.
- **Crusader**: big, clean, white-and-blue civilian look. Hercules is a huge winged cargo lifter; Ares is a heavy one-seat fighter; Spirit is a mid-size ship.
- **Argo**: industrial utility ships, typically yellow or orange. MOLE is a multi-crew miner with three laser arms; Raft is a cargo carrier; SRV is a tug.
- **Esperia**: licensed replicas of alien designs. Talon and Prowler are Tevarin; Glaive and Blade are Vanduul.
- **Aopoa and Gatac**: Xi'an manufacturers with smooth, organic, layered hulls (Khartu-al, San'tok.yāi, Syulen, Railen). **Banu** Defender: organic-looking and asymmetric. **Vanduul** Scythe: a black blade with one large central fin.

**Always confirm against official art from the matrix JSON before naming a ship.**

### Full flight-ready list
- **Aegis Dynamics (AEGS)**: Avenger Stalker (Interceptor, 20 m); Avenger Titan Renegade (Light Freight, 20 m); Avenger Warlock (Interdiction, 20 m); Avenger Titan (Light Freight, 20 m); Gladius (Light Fighter, 21 m); Gladius Valiant (Light Fighter, 21 m); Gladius Pirate Edition (Light Fighter, 21 m); Sabre (Stealth Fighter, 24.5 m); Sabre Comet (Stealth Fighter, 24.5 m); Sabre Raven (Interdiction, 24.5 m); Sabre Firebird (Stealth Fighter, 24.5 m); Sabre Peregrine (Racing, 24.5 m); Sabre Raven EX (Medium Fighter, 24.5 m); Eclipse (Stealth Bomber, 24.5 m); Vanguard Warden (Heavy Fighter, 48 m); Vanguard Harbinger (Heavy Fighter / Bomber, 48 m); Vanguard Sentinel (Heavy Fighter / Bomber, 48 m); Vanguard Hoplite (Dropship, 48 m); Redeemer (Gunship, 51 m); Retaliator (Modular, 70.5 m); Hammerhead (Heavy Gunship, 120 m); Tiburon (Heavy Gunship, 121 m); Reclaimer (Heavy Salvage, 160 m); Idris-M (Frigate, 243 m); Idris-P (Frigate, 243 m)
- **Anvil Aerospace (ANVL)**: C8 Pisces (Pathfinder, 16 m); C8X Pisces Expedition (Pathfinder, 16 m); C8R Pisces (Medical, 16 m); Ballista (Anti-Air, 17 m); Anvil Ballista Snowblind (Military, 17 m); Anvil Ballista Dunestalker (Military, 17 m); Spartan (Passenger, 17 m); Centurion (Anti-Air, 17 m); Arrow (Light Fighter, 17.25 m); Terrapin (Pathfinder, 20 m); Terrapin Medic (Medical, 20 m); F7A Hornet Mk II (Medium Fighter, 22.5 m); F7C Hornet Mk II (Medium Fighter, 22.5 m); F7C-R Hornet Tracker Mk II (Pathfinder, 22.5 m); F7C-S Hornet Ghost Mk II (Stealth Fighter, 22.5 m); Gladiator (Bomber, 22.75 m); Hawk (Light Fighter, 23 m); Hurricane (Heavy Fighter, 24 m); F7C-M Super Hornet Mk II (Medium Fighter, 24 m); F8C Lightning (Heavy Fighter, 26 m); F8C Lightning Executive Edition (Heavy Fighter, 26 m); F7C Hornet Mk I (Medium Fighter, 28.25 m); F7C Hornet Wildfire Mk I (Medium Fighter, 28.25 m); F7A Hornet Mk I (Medium Fighter, 28.25 m); F7C-S Hornet Ghost Mk I (Stealth Fighter, 28.25 m); F7C-R Hornet Tracker Mk I (Pathfinder, 28.25 m); F7C-M Super Hornet Mk I (Medium Fighter, 28.25 m); F7C-M Super Hornet Heartseeker Mk I (Medium Fighter, 28.25 m); Valkyrie (Dropship, 48 m); Valkyrie Liberator Edition (Dropship, 48 m); Asgard (Dropship, 48 m); Paladin (Gunship, 53 m); Liberator (Light Carrier, 119 m); Carrack (Expedition, 126 m); Carrack Expedition (Expedition, 126 m); Carrack w/C8X (Expedition, 126.5 m); Carrack Expedition w/C8X (Expedition, 126.5 m)
- **Aopoa (XNAA)**: Nox (Racing, 1.45 m); Nox Kue (Racing, 1.45 m); San'tok.yāi (Medium Fighter, 24 m); Khartu-al (Light Fighter, 32 m)
- **Argo Astronautics (ARGO)**: MOTH (Medium Salvage, 0 m); ATLS (Cargo, 1.8 m); ATLS GEO (Mining, 1.8 m); ATLS IKTI Akuma (Combat, 1.8 m); CSV-SM (Light Freight, 6 m); MPUV Personnel (Passenger, 10.5 m); MPUV Cargo (Light Freight, 10.5 m); MPUV Tractor (Light Freight, 10.5 m); SRV (Recovery, 31.5 m); RAFT (Medium Freight, 39.5 m); MOLE (Medium Mining, 45 m); Argo Mole Carbon Edition (Medium Mining, 45 m); Argo Mole Talus Edition (Medium Mining, 45 m)
- **Banu (BANU)**: Defender (Light Fighter, 24.5 m)
- **Consolidated Outland (CNOU)**: HoverQuad (Passenger, 1.45 m); Nomad (Starter / Light Freight, 19 m); Mustang Alpha (Starter / Light Freight, 21.5 m); Mustang Beta (Pathfinder, 21.5 m); Mustang Gamma (Racing, 21.5 m); Mustang Delta (Light Fighter, 21.5 m); Mustang Omega (Racing, 21.5 m); Mustang Alpha Vindicator (Starter / Light Freight, 21.5 m)
- **Crusader Industries (CRUS)**: Intrepid (Starter / Light Freight, 23.07 m); Ares Inferno (Heavy Fighter, 27 m); Ares Ion (Heavy Fighter, 27 m); C1 Spirit (Light Freight, 44 m); A1 Spirit (Bomber, 44 m); Mercury (Medium Freight, 51 m); C2 Hercules (Medium Freight, 70 m); M2 Hercules (Medium Freight, 70 m); A2 Hercules (Heavy Bomber, 70 m)
- **Drake Interplanetary (DRAK)**: Mule (Light Freight, 6 m); Pitbull (Snub Fighter, 6 m); Dragonfly Yellowjacket (Racing, 7 m); Dragonfly Black (Racing, 7 m); Caterpillar (Medium Freight, 13.4 m); Buccaneer (Light Fighter, 15.25 m); Golem (Starter / Light Mining, 15.5 m); Golem OX (Light Freight, 15.5 m); Cutter (Starter / Pathfinder, 20 m); Cutter Scout (Pathfinder, 20 m); Cutter Rambler (Expedition, 20 m); Marauder (Medium Fighter, 20 m); Herald (Medium Data, 24.75 m); Clipper (Generalist, 26.5 m); Vulture (Light Salvage, 34 m); Cutlass Black (Light Freight / Medium Fighter, 37.5 m); Cutlass Red (Medical, 37.5 m); Cutlass Blue (Interdiction, 37.5 m); Cutlass Steel (Dropship, 37.5 m); Corsair (Expedition, 53 m); Ironclad (Heavy Freight, 117 m); Ironclad Assault (Heavy Dropship, 117 m)
- **Esperia (ESPR)**: Blade (Light Fighter, 20.5 m); Talon (Light Fighter, 24 m); Talon Shrike (Light Fighter, 24 m); Glaive (Medium Fighter, 33 m); Prowler (Dropship, 34 m); Prowler Utility (Light Freight, 34 m); Stinger (Heavy Fighter, 36 m)
- **Gatac Manufacture (GAMA)**: Syulen (Starter / Pathfinder, 25 m); Hyūn (Generalist, 36.8 m); Railen (Medium Freight, 52 m); Tyilui (Snub Carrier, 52 m)
- **Grey's Market (GREY)**: Basher (Light Fighter, 13.7 m); Shiv (Heavy Fighter, 37.5 m)
- **Greycat Industrial (GRIN)**: PTV (Passenger, 3.5 m); UTV (Passenger, 4 m); ROC (Light Mining, 6 m); STV (Passenger, 6 m); MTC (Pathfinder, 6 m); ROC-DS (Light Mining, 6.6 m); MDC (Anti-Air, 7 m)
- **Kruger Intergalactic (KRIG)**: P-52 Merlin (Snub Fighter, 12 m); P-72 Archimedes (Racing, 12 m); P-72 Archimedes Emerald (Racing, 12 m); S-65 Stingray (Medium Fighter, 20.447 m); L-21 Wolf (Light Fighter, 21.5 m); L-22 Alpha Wolf (Light Fighter, 21.5 m)
- **MISC (MISC)**: Reliant Kore (Starter / Light Freight, 14.75 m); Reliant Mako (Reporting, 14.75 m); Reliant Sen (Light Science, 14.75 m); Reliant Tana (Light Fighter, 14.75 m); Prospector (Light Mining, 26.5 m); Fortune (Light Salvage, 26.5 m); Hull A (Light Freight, 30 m); Starlite (Light Refueling, 32 m); Freelancer (Light Freight, 38 m); Freelancer DUR (Expedition, 38 m); Freelancer MAX (Medium Freight, 38 m); Freelancer MIS (Gunship, 38 m); Hull B (Medium Freight, 71 m); Starlancer MAX (Medium Freight, 83 m); Starlancer TAC (Gunship, 90 m); Hull C (Heavy Freight, 91.17 m); Starfarer (Heavy Refueling, 102 m); Starfarer Gemini (Heavy Refueling, 102 m)
- **Mirai (MRAI)**: Pulse (Pathfinder, 3.5 m); Pulse LX (Racing, 3.5 m); Fury (Snub Fighter, 7 m); Fury MX (Snub Fighter, 7 m); Fury LX (Racing, 7 m); Razor (Racing, 12.5 m); Razor EX (Stealth Fighter, 12.5 m); Razor LX (Racing, 12.5 m); Guardian (Heavy Fighter, 24.3 m); Guardian QI (Interdiction, 24.3 m); Guardian MX (Heavy Fighter, 26 m)
- **Origin Jumpworks (ORIG)**: X1 (Passenger, 1.55 m); X1 Velocity (Racing, 1.55 m); X1 Force (Passenger, 1.55 m); M50 (Racing, 11.5 m); M80 (Heavy Fighter, 11.5 m); 85X (Touring, 13.5 m); 100i (Starter / Pathfinder, 19 m); 125a (Light Fighter, 19 m); 135c (Light Freight, 19 m); 300i (Luxury Touring, 27 m); 315p (Pathfinder, 27 m); 350r (Racing, 27 m); 325a (Interceptor, 27.5 m); 400i (Expedition, 56 m); 600i Touring (Luxury Touring, 91.5 m); 600i Explorer (Expedition, 91.5 m); 890 Jump (Luxury Touring, 210 m)
- **Roberts Space Industries (RSI)**: Ursa (Pathfinder, 6 m); Ursa Fortuna (Pathfinder, 6 m); Ursa Medivac (Medical, 6 m); Skylark (Snub Fighter, 7 m); Lynx (Luxury Touring, 7.75 m); Salvation (Starter / Light Salvage, 14.5 m); Aurora Mk I ES (Starter / Pathfinder, 19 m); Aurora Mk I LX (Pathfinder, 19 m); Aurora Mk I MR (Light Fighter, 19 m); Aurora Mk I CL (Light Freight, 19 m); Aurora Mk I LN (Light Fighter, 19 m); Aurora Mk I SE (Light Fighter, 19 m); Aurora Mk II (Starter / Light Fighter, 27.4 m); Mantis (Interdiction, 30 m); Meteor (Medium Fighter, 30 m); Scorpius (Heavy Fighter, 32 m); Scorpius Antares (Heavy Fighter, 32 m); Zeus Mk II ES (Expedition, 46 m); Zeus Mk II CL (Medium Freight, 46 m); Apollo Triage (Medical, 54 m); Apollo Medivac (Medical, 54 m); Hermes (Medium Freight, 58 m); Constellation Mk IV Aquila (Expedition, 62 m); Constellation Mk IV Andromeda (Medium Freight / Gun Ship, 62 m); Constellation Mk IV Phoenix (Luxury Touring, 62 m); Constellation Mk IV Taurus (Medium Freight, 69 m); Constellation Mk V Centaurus (Medium Freight / Gun Ship, 82.5 m); Perseus (Heavy Gunship, 100 m); Galaxy (Modular, 110 m); Polaris (Corvette, 181 m)
- **Tumbril (TMBL)**: Cyclone (Passenger, 6 m); Cyclone TR (Anti-Vehicle, 6 m); Cyclone RC (Racing, 6 m); Cyclone RN (Pathfinder, 6 m); Cyclone AA (Anti-Air, 6 m); Cyclone MT (Anti-Air, 6 m); Storm (Light Tank, 7.65 m); Storm AA (Light Tank, 7.65 m); Nova (Heavy Tank, 20 m)
- **Vanduul (VNCL)**: Scythe (Medium Fighter, 33 m)
