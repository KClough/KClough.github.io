---
title: Chase H.Q., Night Striker and S.C.I. on the 3DS
date: 2026-12-22
platform: 3ds
summary: Three of Taito's Z-board arcade games, recompiled for the New 3DS, with the road and everything on it in stereo 3D.
state: Work in progress, source available
tested: New 3DS and the Azahar emulator
links:
  - { text: "KClough/taito-z-3ds", url: "https://github.com/KClough/taito-z-3ds" }
image: taitoz-1.png
---
Chase H.Q. (1988), Night Striker (1989) and S.C.I. (1989) are Taito arcade games built on the same board, the Taito Z. As far as I could find, no Taito Z game had been translated into native code before. The port borrows the recompiler from my [Lucky & Wild](/lucky-and-wild-3ds/) port: the games' 68000 code is turned into C ahead of time, from your own ROMs. The sound processor runs on a small interpreter, the 3DS graphics chip draws the picture, and the sound is mixed on a second core.

{% shots "From the port's test build on a Mac, which runs the same translated code.", "taitoz-1.png", "A black Porsche on a straight road towards a city skyline and green trees, in Chase H.Q.", "taitoz-2.png", "A flying car over a curving highway between tall buildings at sunset, in Night Striker", "taitoz-3.png", "A red Nissan chasing a car on a desert road and firing at it, in S.C.I." %}

## Depth from the road

Like Lucky & Wild, these games have no 3D models. The road is drawn line by line, each line squeezed to suit its distance, so the depth of every line is already there. Cars, trees and signs take the depth of the road line they stand on. In Night Striker, things in the air take theirs from how large they're drawn.

The sky and scenery sit far back. The score, the timer and the gauges stay at the screen.

## Checks

Over a scripted 15-minute session per game, the translated code gives the same memory as a plain 68000 interpreter, with every instruction translated. The pictures match MAME's, apart from Chase H.Q.'s gear lever, which MAME draws from cabinet artwork. The port draws its own lever beside the picture.

In the emulator at the clock speed I use as a stand-in for the console, Chase H.Q. and Night Striker run a little faster than needed. S.C.I. is the tightest, at about full speed.

## On the console

All three run on my New 3DS, and Chase H.Q. and S.C.I. run great. I haven't measured their frame rates there or played them to the end. In Night Striker, buildings behind a sloping road can still show, and I don't know whether the arcade did the same.

There's no ready-made download, because it would contain code made from the arcade ROMs. You need your own `chasehq`, `nightstr` or `sci` ROM set, and you build it yourself. I haven't tested on an original 3DS.
