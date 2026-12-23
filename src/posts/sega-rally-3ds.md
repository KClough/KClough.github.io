---
title: Sega Rally on the 3DS
date: 2026-12-21
platform: 3ds
summary: The 1995 arcade game, recompiled for the New 3DS and running at full speed, with stereo 3D and widescreen races.
state: Work in progress, source available
tested: New 3DS and the Azahar emulator
builton: { text: Sega-Model2-recomp-PSVita by RetroValou, url: "https://github.com/RetroValou/Sega-Model2-recomp-PSVita" }
links:
  - { text: "KClough/Sega-Model2-recomp-3ds, branch n3ds", url: "https://github.com/KClough/Sega-Model2-recomp-3ds/tree/n3ds" }
image: srally-demo-1.png
---
This is the arcade version of Sega Rally Championship, not the Saturn one. RetroValou's project translates games for Sega's Model 2 arcade board into C++ that runs on the PS Vita. I started from that and added a New 3DS version, with its own renderer and the 3D slider.

{% stereo "srally", "A white Toyota Celica sliding along a gravel road between green hills, seen from behind", "Both eyes of a race, captured in the emulator." %}

## Will it fit?

Before writing a renderer, I ran the game on the console with no picture at all, just to time it. The arcade board steps the game 57.5 times a second, which leaves 17.4 milliseconds for each step. On one processor core it needed 22.4, before drawing anything.

So the work is split. The game and the drawing lists run on the main core, and the geometry and sound run on one of the New 3DS's extra cores. The geometry is only worked out in full for every second step, so you see 28.8 pictures a second where the arcade showed 57.5. The game itself still runs at the arcade's speed.

{% shots "The arcade's own demo, running in the emulator in widescreen.", "srally-demo-1.png", "A Lancia Delta in Martini colors leaping over a crest on a red dirt road, with a Toyota behind it", "srally-demo-2.png", "The Lancia kicking up gravel beside the Toyota on an open bend", "srally-demo-3.png", "The Lancia sliding through a tunnel lit in orange" %}

## A crash the emulator allowed

That first test ran in the emulator and crashed on the console before it had started. It asked for one block of 116 MB of memory. The console refuses that, but the emulator hands it over without complaint. Splitting the memory the usual way and keeping one copy of the large tables, not two, fixed it.

## Depth and a wider road

With the slider up, both eyes draw the same scene, moved sideways according to distance. The rev counter's needle and the mirror's frame are flat overlays, so they stay level with the screen.

Races also fill the whole width of the 3DS screen. The picture isn't stretched: the port keeps more of the scenery at each side, and moves the times and your position out to the edges. Menus stay in the original shape. Tapping the bottom screen switches it on and off.

## On the console

It runs at full speed on my New 3DS with stereo, widescreen and smoothed edges all on, apart from short dips to about 90% while scenes load. The 3D is comfortable and I didn't notice any stutter.

The newest parts have only been checked in the emulator so far: a menu for choosing the region and difficulty, using the C-stick as a gradual gas and brake pedal, and sharper textures.

There's no ready-made download, because it would contain code made from the arcade ROMs. You need your own ROM set, and you build it yourself. I haven't tested it on an original 3DS.
