---
title: Steel Gunner and Burning Force on the 3DS
date: 2026-12-22
platform: 3ds
summary: Three more Namco arcade games on the code from my Lucky & Wild port, with stereo 3D and touch-screen aiming.
state: Work in progress, source available
tested: Azahar emulator, not properly tested on the New 3DS yet
builton: { text: Lucky & Wild Reloaded HD by LUCKYnWILD, url: "https://github.com/LUCKYnWILD/Lucky-and-Wild-Reloaded-HD" }
links:
  - { text: "KClough/Lucky-and-Wild-Reloaded-HD, branch steel-gunner", url: "https://github.com/KClough/Lucky-and-Wild-Reloaded-HD/blob/steel-gunner/n3ds/STEEL-GUNNER.md" }
image: steelgunner-1.png
---
Steel Gunner 2, Steel Gunner and Burning Force run on the same Namco arcade board as [Lucky & Wild](/lucky-and-wild-3ds/). LUCKYnWILD's recompiler already translated that board's main processors into C, and my 3DS version already drew its graphics with the 3D slider. So these three games mostly needed what makes each of them different.

{% shots "Steel Gunner 2, Steel Gunner and Burning Force, from the test build on a Mac, which runs the same translated code.", "steelgunner-1.png", "A street at night with a fireball on the left, a jet-pack trooper in the air and a white car on the right", "steelgunner-2.png", "Green robots advancing past orange and white fuel tanks under a grey sky", "steelgunner-3.png", "A red and white robot boss rising out of a blue sea, seen from a hovering craft's cockpit" %}

## A gun on a touch screen

Steel Gunner and its sequel are light-gun games. On the 3DS you drag on the bottom screen to move the sight, like a mouse, and holding the stylus down fires. Left and right on the D-pad change how far the sight moves for each drag. The C-Stick and the Circle Pad aim too.

The first Steel Gunner has no sight of its own. It only shows a mark where your shots land, a few frames after you fire. When that mark is gone, the port draws the same mark where the gun points, so there's always exactly one.

## One more chip

The first Steel Gunner and Burning Force use an older input chip than Lucky & Wild, a small Hitachi processor. I wrote a core for it, following how MAME describes the chip.

## A sound check that came too early

Burning Force was silent on the console. Shortly after starting, it releases the sound processor and expects an answer within about two frames, or it holds the sound processor off for good. The 3DS port runs sound one frame behind, on a second core, so the answer came too late. Now sound runs in step with the game on the main core for the first ten seconds, then moves to the second core.

Burning Force's sea is a single layer whose colours rotate every frame. Decoding it again each frame cost too much, so each patch of the layer remembers which colours it uses and is recoloured in place. That roughly halved the time to draw a picture.

## Depth

The arcade board has no 3D models: everything is a flat picture drawn bigger as it gets closer. Here the size each picture is drawn at gives its distance. In Burning Force the ground also gets deeper towards the horizon. The score and the gauges stay at the screen.

## On the console

All three work in the emulator, but I haven't properly tested them on my New 3DS yet, so expect rough edges. They're one player only.

There's no ready-made download, because it would contain code made from the arcade ROMs. You need your own ROM sets, and you build it yourself. Burning Force also needs the `ordyne` set, for a table of sprite sizes. The original 3DS is too slow.
