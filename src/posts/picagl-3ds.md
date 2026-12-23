---
title: "picaGL: two eyes and a sideways bug"
date: 2026-11-14
platform: 3ds
summary: Stereo support for the library that lets OpenGL games run on the 3DS.
state: In review
tested: New 3DS and the Azahar emulator, through Quake II
builton: { text: picaGL by masterfeizz, url: "https://github.com/masterfeizz/picaGL" }
links:
  - { text: "Pull request 6", url: "https://github.com/masterfeizz/picaGL/pull/6" }
---
picaGL turns OpenGL calls into commands for the 3DS's graphics chip. The 3DS versions of [Quake](/quake-3ds/) and [Quake II](/quake-2-3ds/) both draw through it, and it had no way to draw a separate picture for each eye.

Now a game can turn stereo on and choose which eye it's drawing. The library swaps the screen only when both pictures are ready. Games that never ask for stereo should behave exactly as before.

## Up is sideways

The 3DS's top screen is mounted on its side, so picaGL rotates everything it draws. One calculation missed out on that. If a view was off-center, the picture moved up or down instead of left or right.

It's an easy one to miss, because a centered view isn't affected. Stereo needs an off-center view for each eye, so it showed up straight away.
