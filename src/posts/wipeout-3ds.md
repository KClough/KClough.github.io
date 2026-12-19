---
title: The first WipEout on the 3DS
date: 2026-12-14
platform: 3ds
summary: phoboslab's WipEout rewrite with a new renderer for the 3DS, plus a fix for a shield with a hole in it.
state: Personal build
tested: Azahar emulator
builton: { text: wipeout-rewrite by phoboslab, url: "https://github.com/phoboslab/wipeout-rewrite" }
image: wipeout-l.png
---
Before XL and WipEout 3, we started with the 1995 original. Dominic Szablewski's wipeout-rewrite is compact C with a clean split between the game and its renderer, so the port is mostly two new files: one that draws with the 3DS's GPU, and one for sound, files and controls.

{% stereo "wipeout", "The WipEout options menu with a ship turning behind the text", "The menu in both eyes. The text floats in front of the ship." %}

## Depth in the menus

The stereo effect records one frame's drawing and plays it back once per eye. In the menus, the spinning ships poked through the text in front of them. Text drawn after a 3D model now sits nearer than the model does.

## The hole in the shield

With the cockpit view on, the shield had a gap straight ahead. This one wasn't a 3DS problem. The code meant to flip the shield's triangles to face inwards, but it swapped a corner with itself, so nothing changed and the GPU skipped them.

In the emulator, races run at 60 fps. The original project has no license, so I haven't published this build or its source.
