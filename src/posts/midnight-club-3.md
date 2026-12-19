---
title: "Midnight Club 3: a stray blue line"
date: 2026-12-17
platform: linux-handhelds
summary: Cleaning up the edges of the widescreen picture on the Retroid Pocket Flip 2.
state: In my fork, the original is archived
tested: Retroid Pocket Flip 2
builton: { text: mcdub3-nx by laureladastra, url: "https://github.com/laureladastra/mcdub3-nx" }
links:
  - { text: "My fork, branch dub-race-edges", url: "https://github.com/KClough/mcdub3-nx/tree/dub-race-edges" }
---
mcdub3-nx recompiles Midnight Club 3: DUB Edition to run natively on several systems, including ARM Linux. On the Flip 2 it ran well, but races had two flaws at the edges of the screen.

**A blue strip on the left.** The game parks a menu panel just off the edge of a 4:3 picture. In widescreen, four columns of it show. We added a setting that trims a few columns from that side.

**A white line near the right and bottom.** A setting for this already existed, but it was only turned on for the Remix version of the game. It's now on for DUB Edition too.

The original project was archived before I could send these, so they live in my fork.
