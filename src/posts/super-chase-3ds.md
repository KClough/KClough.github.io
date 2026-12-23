---
title: Super Chase on the 3DS
date: 2026-12-22
platform: 3ds
summary: Taito's 1992 follow-up to Chase H.Q., with its three processors recompiled for the New 3DS and the road in stereo 3D.
state: Work in progress, source available
tested: New 3DS and the Azahar emulator
links:
  - { text: "KClough/super-chase-3ds", url: "https://github.com/KClough/super-chase-3ds" }
image: superchase-1.png
---
Super Chase: Criminal Termination (1992) is the sequel to Chase H.Q. that Taito built for a heavier board: a 68EC020 runs the game, a 68000 works out the road, and the sound board has a 68000 of its own. MAME runs it slowly even on a fast computer. The port reuses the recompiler from my [Taito Z](/taito-z-3ds/) and [Lucky & Wild](/lucky-and-wild-3ds/) ports: all three processors' code is turned into C ahead of time, from your own ROMs. The game runs on one core of the New 3DS, and the road and sound processors on another.

{% shots "From the port's test build on a Mac, which runs the same translated code.", "superchase-1.png", "The cockpit view on a coastal road with palm trees and shops, in Super Chase", "superchase-2.png", "The player's red car from behind at a crossing with traffic lights and palm trees", "superchase-3.png", "A man in a red suit clutching his head as a blue convertible drives off, from the attract mode" %}

## Matching the arcade

I checked the Mac build against MAME frame by frame. Every picture of the attract mode and a whole race, up to frame 6,000, matches MAME's apart from a few marks MAME draws itself. A few of the problems found on the way:

- One background layer's tile pixels were in the wrong order, which scrambled the title text.
- The vblank interrupt has to come after the picture is taken, not before.
- Zoomed sprites need to pick their pixels exactly the way the arcade chip does.
- To compare races at all, MAME needed the same steering-wheel calibration as the port. Otherwise its car steers hard to one side.

The cockpit shakes all the time. That's the arcade's own engine vibration: MAME's hood moves the same 4 pixels on the same 4-frame cycle.

The two cores exchange results 4 times a frame. Swapping once per frame made the car jitter, because each side was always a frame behind the other.

## Depth from the road

As in the Taito Z games, there are no 3D models. The road is drawn line by line, so each line's distance gives its depth, and cars, trees and buildings take the depth of the road line they stand on. The sky sits far back. The score, timer and gauges stay at the screen.

## On the console

It runs on my New 3DS at full speed with the 3D slider up. I haven't played it to the end. The console's graphics chip samples textures differently from the emulator, which put stray lines in zoomed sprites until I moved the sampling away from texel edges.

There's no ready-made download, because it would contain code made from the arcade ROMs. You need your own `superchs` ROM set, and you build it yourself. The original 3DS is too slow.
