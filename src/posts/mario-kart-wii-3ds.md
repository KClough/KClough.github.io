---
title: "Mario Kart WiiDS: slide for 3D, or for sharpness"
date: 2026-11-15
platform: 3ds
summary: Choosing the sharper 800-pixel mode turned 3D off. Now the 3D slider picks between them.
state: In review
tested: New 3DS
builton: { text: Mario Kart WiiDS by ethanseagull, url: "https://github.com/ethanseagull/MarioKartWiiDS" }
links:
  - { text: "Pull request 4", url: "https://github.com/ethanseagull/MarioKartWiiDS/pull/4" }
---
Mario Kart WiiDS is a native 3DS port of Mario Kart Wii. It can draw the top screen 800 pixels wide for a sharper picture, or draw two 400-pixel pictures for 3D. The console can't do both at once.

The port settled that in the options menu: with 800-pixel mode on, the 3D slider did nothing. To see a race in 3D you had to go and change a setting.

With this change the slider decides. Slide it up for 3D and all the way down for the sharp picture.

The port had avoided this because, according to a note in its code, switching between the two looked bad. On my New 3DS the switch is smooth.
