---
title: WipEout 3 on the 3DS
date: 2026-12-16
platform: 3ds
summary: A New 3DS port of the ship3out reconstruction, with the 3D slider controlling real depth.
state: Playable, download available
tested: New 3DS XL and the Azahar emulator
builton: { text: ship3out by hueponik, url: "https://codeberg.org/hueponik/ship3out" }
links:
  - { text: "KClough/ship3out, branch n3ds", url: "https://github.com/KClough/ship3out" }
  - { text: "Download (.3dsx)", url: "https://github.com/KClough/ship3out/releases" }
image: wo3-l.png
---
This is a port of ship3out, a reconstruction of WipEout 3: Special Edition, to the New 3DS. It's the third WipEout we've brought to the console, after [the original](/wipeout-3ds/) and [XL](/wipeout-xl-3ds/).

{% stereo "wo3", "A yellow and teal ship racing towards a yellow billboard", "Both eyes of a race in the emulator." %}

## How it works

The game runs on the New 3DS's extra core. While it works on the next step, the main cores draw the previous one.

The first version replayed the PlayStation's own drawing commands. It worked, but it was the PlayStation picture: 4:3, 25 pictures a second and no real depth buffer. ship3out also describes each scene as 3D data for its Remastered renderer, so races now use that instead. They fill the whole screen and have a real camera for each eye. Menus still use the original drawing.

{% shots "A race in the emulator, with the 3D slider down.", "wo3-race-1.png", "A ship passing under a large screen showing a green robot", "wo3-race-2.png", "The ship heading for a yellow billboard in a wide tunnel", "wo3-race-3.png", "The ship on a banked bend, with a red and yellow sign ahead" %}

## 30 pictures from a 25 Hz game

This is the European version, which updates 25 times a second. Speeding it up to 30 would make the game itself 20% faster. Instead, the game keeps its own pace and the 3DS draws pictures in between its steps.

On my New 3DS XL, my longest measured race in 3D averaged about 29 pictures a second. It isn't a locked 30 yet: busy spots can dip to about 25, with the slider up or down. The game itself keeps its speed.

## The movies

The console couldn't decode the disc's movies fast enough, even with the work split over two cores. A script now converts them once, from your own disc, into a texture format the 3DS's GPU reads directly. They play at full speed.

## Music on the bottom screen

{% shot "wo3-music.png", "The bottom screen, showing the track number, time, title and artist, with PREV, RANDOM and NEXT below", "The music screen in the emulator." %}

As in [the first WipEout](/wipeout-3ds/), the bottom screen shows the track and lets you change it, using the game's own menu font. A pick lasts until the race ends.

The two screens on my console show the same grey differently: bluish on top, pinkish below. The music screen's colors are adjusted so the two look close there. On another 3DS they may not match as well.

## What broke on real hardware

The emulator was happy well before the console was.

- **Missing track and HUD.** Textures were cached in blocks that were too large. The cache ran out and thousands of polygons a second were dropped. Smaller blocks fixed it.
- **Flickering depth.** A quarter of the depth lookups were missing because newer entries overwrote older ones.
- **A five-second freeze.** The likely cause was writing a log line to the SD card. Logging and CD audio now have threads of their own.
- **4× anti-aliasing hung my console's GPU** on the first frame, so 2× is the default.

- **Garbled walls.** I once saw letters on the track walls. I never managed to reproduce it, so I added checks that should repair a bad texture, but I can't say the cause is fixed.

I haven't gone through every track, or tested it on an original 3DS.

There's a ready-made .3dsx on the [Releases page](https://github.com/KClough/ship3out/releases), built by GitHub. You need the European disc of WipEout 3: Special Edition, as a CUE and BIN. CHD images don't open on the 3DS yet. The release notes say where the files go, and how to convert the movies so they play at full speed.
