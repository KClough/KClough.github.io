---
title: Four small patches to other people's ports
date: 2026-12-17
platform: 3ds
summary: A brightness slider, a 3D slider, a second stick and a stray blue line.
state: Two shipped, one in review, one in my fork
tested: See each patch
links:
  - { text: "Blake Stone (1)", url: "https://github.com/xXNukem/bstone-3ds/pull/1" }
  - { text: "PuebloCTR (9)", url: "https://github.com/lonelyversemaker/PuebloCTR/pull/9" }
  - { text: "Mario Kart WiiDS (4)", url: "https://github.com/ethanseagull/MarioKartWiiDS/pull/4" }
  - { text: "Midnight Club 3 fork", url: "https://github.com/KClough/mcdub3-nx/tree/dub-race-edges" }
---
Some work is too small for a post of its own.

## PuebloCTR: brightness

In this New 3DS port of a 2005 GameCube game, the Brightness option did nothing. The GameCube applied it while copying the finished picture to the screen, a step the port left out. We added it as a final pass over the picture. The author adjusted it, tested it on a New 3DS, and [released it in 0.2](https://github.com/lonelyversemaker/PuebloCTR/releases/tag/v0.2.0).

## Blake Stone: the second stick

The New 3DS's C-stick and extra shoulder buttons only worked in some control schemes. Now the stick turns and the buttons change weapon in all of them. This one is merged.

## Mario Kart WiiDS: 3D or sharp

The port has an 800-pixel mode with a sharper picture, and turning it on disabled 3D. With this change the slider decides. Slide it up for 3D and down for the sharp picture. The switch is smooth on my New 3DS, and the pull request is open.

## Midnight Club 3: a line at the edge

In widescreen on the Retroid Pocket Flip 2, four columns of a light blue panel showed at the left edge. The game parks that panel just off a 4:3 screen. We added a setting that trims the edge, and turned on an existing one that removes a white line along the right and bottom. The original project was archived before I could send it, so it's in my fork.
