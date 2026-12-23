---
title: WipEout 3 on the 3DS
date: 2026-12-16
platform: 3ds
summary: A New 3DS port of the ship3out reconstruction, with the 3D slider controlling real depth.
state: Playable, source available
tested: New 3DS and the Azahar emulator
builton: { text: ship3out by hueponik, url: "https://codeberg.org/hueponik/ship3out" }
links:
  - { text: "KClough/ship3out, branch n3ds", url: "https://github.com/KClough/ship3out" }
image: wo3-l.png
---
This is a port of ship3out, a reconstruction of WipEout 3: Special Edition, to the New 3DS. It's the third WipEout we've brought to the console, after [the original](/wipeout-3ds/) and [XL](/wipeout-xl-3ds/).

{% stereo "wo3", "A WipEout 3 ship on a banked track under a deep blue sky", "Both eyes of a race. The scenery sits behind the screen; the ship and the HUD stay level with it." %}

## How it works

The game runs on the New 3DS's extra core. While it works on the next frame, the main core draws the previous one on the GPU. Depth comes from the game's own geometry calculations, so each corner of each polygon is placed properly for each eye.

{% shots "A race in the emulator, at three points on the same track.", "wo3-race-1.png", "A ship leaving the start line towards a large screen showing a green robot, with a crane behind", "wo3-race-2.png", "The ship passing a stack of colored shipping containers", "wo3-race-3.png", "The ship on a dark straight at dusk with a city on the horizon" %}

## What broke on real hardware

The emulator was happy well before the console was.

- **Missing track and HUD.** Textures were cached in blocks that were too large. The cache ran out and thousands of polygons a second were dropped. Smaller blocks fixed it.
- **Flickering depth.** A quarter of the depth lookups were missing because newer entries overwrote older ones.
- **A five-second freeze.** The likely cause was writing a log line to the SD card. Logging and CD audio now have threads of their own.
- **4× anti-aliasing hung my console's GPU** on the first frame, so 2× is the default.

In a profiled race on the console it ran at the PAL version's full speed. The intro movies don't play at full speed there yet. I haven't gone through every track, or tested it on an original 3DS.

You need the European disc of WipEout 3: Special Edition, as a CUE and BIN. CHD images don't open on the 3DS yet.
