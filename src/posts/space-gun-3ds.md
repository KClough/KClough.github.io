---
title: Space Gun on the 3DS
date: 2026-12-22
platform: 3ds
summary: Taito's 1990 light-gun game, recompiled for the New 3DS, with the corridor in stereo 3D and aiming on the touch screen.
state: Work in progress, source available
tested: New 3DS and the Azahar emulator
links:
  - { text: "KClough/space-gun-3ds", url: "https://github.com/KClough/space-gun-3ds" }
image: spacegun-2.png
---
Space Gun is a light-gun game set in the corridors of a spaceship full of aliens. It runs on Taito's Z board, the same one as [Chase H.Q.](/taito-z-3ds/), so this port started as a copy of that one and adds Space Gun's version of the board. Both of its 68000 processors are translated to C from your own ROMs ahead of time, the 3DS graphics chip draws the picture, and the sound is mixed on a second core.

{% shots "The arcade's own demo, from the port's test build on a Mac, which runs the same translated code.", "spacegun-1.png", "An alien bursting out of a hole in a grey corridor wall, with a red targeting frame beside it", "spacegun-2.png", "A tall green alien behind a bulkhead marked 08, with the red sight over its chest", "spacegun-3.png", "A green alien coming round the corner of a corridor, next to a scorched hole in the wall" %}

## Aiming

You drag on the bottom screen to move the sight, like a mouse, and holding the stylus down fires. The shoulder buttons and B throw a bomb, and X is the cabinet's pedal. The C-Stick and Circle Pad aim too.

The game only shows its own sight after you pick up a power-up. Without one, the port draws a green ring where the gun points.

## Depth

Everything in the corridor, walls included, is a flat picture scaled by the board, and the scale says how far away it is. The walls are drawn as narrow strips, so each strip takes the larger of its two scales. The grey backdrop sits far back, and the control panel, the text and the sight stay at the screen.

## Checks

The translated code gives the same memory, frame for frame, as a plain 68000 interpreter over a scripted session of about 16 minutes, and the pictures match MAME's wherever the demo plays in step. In the emulator at the clock speed I use as a stand-in for the console, it runs at 157% to 205% of full speed with stereo on.

## On the console

It plays well on my New 3DS. I haven't played it to the end, and only one player is supported on the 3DS.

There's no ready-made download, because it would contain code made from the arcade ROMs. You need your own `spacegun` ROM set, and you build it yourself. I haven't tested it on an original 3DS.
