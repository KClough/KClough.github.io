---
title: Omega Boost on the 3DS
date: 2026-12-22
platform: 3ds
summary: Polyphony Digital's 1999 PlayStation shooter, translated to native code for the New 3DS, with stereo 3D, widescreen stages and save states.
state: Work in progress, source available
tested: New 3DS and the Azahar emulator
links:
  - { text: "KClough/omega-boost-3ds", url: "https://github.com/KClough/omega-boost-3ds" }
image: omegaboost-2.png
---
Omega Boost is a mech shooter from the studio that made Gran Turismo. This port isn't an emulator. A tool on your computer translates the game's code from your own disc into C, and that is compiled for the 3DS along with a small runtime that stands in for the PlayStation.

That runtime comes from my [Ridge Racer Type 4 port](/ridge-racer-type-4-3ds/), so most of the hard parts already existed: the graphics, the sound chip, the disc and the 3D slider. Omega Boost needed its own fixes on top.

{% shots "Stage 1, from the port's test build on a Mac, which runs the same translated code.", "omegaboost-1.png", "A grey and teal mech floating in space in front of a purple nebula, under the words 1ST ZONE", "omegaboost-2.png", "The mech firing a spread of white laser beams across a starfield", "omegaboost-3.png", "The mech hovering in front of a blue cloud, with the score and energy bars at the edges" %}

## Waiting the PlayStation way

The first build stopped at the memory card check. The game waits for the card in a loop that only ends when the PlayStation's hardware answers. On the 3DS nothing answers unless the runtime is told that loop is a wait, so each one is listed and handled as time passing.

Stages showed a smaller problem. The game asks for a new picture every second screen refresh, which is how it holds 30 pictures a second. The stereo code only started a new picture on the other kind of request, so in stages every corner kept its depth from the menus and the 3D was flat.

## Depth

Each corner the game sends through the PlayStation's geometry chip gets its real distance, so the mech, the enemies and the debris sit at their true depth. Flames, glows and other flat effects take their depth from the scene around them, and the HUD stays at the screen. One boss's beam split into dark streaks in 3D until its glowing pieces all shared one depth.

## Wider, and save states

Stages fill the whole width of the 3DS screen. The game draws more on each side, and the energy bars and score move out to the edges. The game also skips effects it thinks are off the screen, so those checks are widened as the code is translated. I think they were why explosions looked broken at the sides.

A button on the bottom screen opens three save state slots, drawn in the game's own HUD style with its own font.

## On the console

It runs very well on my New 3DS, and the 3D is close to right. I haven't measured the frame rate on the console yet; stages are meant to run at 30 pictures a second. I've mostly played the first stage. I haven't played it to the end, saving to the memory card is untested, and I've only confirmed the save states in the emulator.

There's no ready-made download, because it would contain code made from the disc. You need your own copy of the US version, and you build it yourself. I haven't tested it on an original 3DS.
