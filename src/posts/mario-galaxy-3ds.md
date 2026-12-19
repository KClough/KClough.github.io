---
title: Picking up the Mario Galaxy 3DS port
date: 2026-11-15
platform: 3ds
summary: A short look at an archived port of Super Mario Galaxy, and one change that made it faster.
state: Paused
tested: New 3DS
builton: { text: SMG-3DS by cmyksoda, url: "https://github.com/cmyksoda/SMG-3DS" }
---
SMG-3DS runs the decompiled code of Super Mario Galaxy on a New 3DS, translating the Wii's graphics commands every frame. Its author archived it in October and left careful handoff notes, including one speed idea they hadn't tried on a console.

The idea is to let the GPU start on each part of a frame as soon as that part is ready, instead of waiting for the whole frame. We built it both ways and compared them on the console. The new way was faster, though graphical errors remain.

We also traced the hang when you close the game from the HOME menu. The port skips one step that normally tells the system the program is finished. That fix is written down but not made.

I've stopped here for now.
