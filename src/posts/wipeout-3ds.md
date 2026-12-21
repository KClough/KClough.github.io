---
title: The first WipEout on the 3DS
date: 2026-12-14
platform: 3ds
summary: phoboslab's WipEout rewrite with a new renderer for the 3DS, plus a fix for a shield with a hole in it.
state: Work in progress, source available
tested: New 3DS and the Azahar emulator
builton: { text: wipeout-rewrite by phoboslab, url: "https://github.com/phoboslab/wipeout-rewrite" }
links:
  - { text: "KClough/wipeout-rewrite, branch n3ds", url: "https://github.com/KClough/wipeout-rewrite/tree/n3ds" }
image: wipeout-terramax.png
---
Before XL and WipEout 3, we started with the 1995 original. Dominic Szablewski's wipeout-rewrite is compact C with a clean split between the game and its renderer, so the port is mostly two new files: one that draws with the 3DS's GPU, and one for sound, files and controls.

{% stereo "wipeout", "The WipEout options menu with a ship turning behind the text", "The menu in both eyes. The text floats in front of the ship." %}

{% shots "Three tracks in the emulator: Terramax, Karbonis V and Arridos IV.", "wipeout-terramax.png", "A green and yellow ship heading for an uphill bend between green hills, under a blue sky", "wipeout-karbonis.png", "The ship approaching a tunnel, with fir trees and pagodas beside the track", "wipeout-arridos.png", "The ship racing through a canyon of striped orange rock" %}

## Depth in the menus

The stereo effect records one frame's drawing and plays it back once per eye. In the menus, the spinning ships poked through the text in front of them. Text drawn after a 3D model now sits nearer than the model does.

## The hole in the shield

With the cockpit view on, the shield had a gap straight ahead. This one wasn't a 3DS problem. The code meant to flip the shield's triangles to face inwards, but it swapped a corner with itself, so nothing changed and the GPU skipped them.

In the emulator, races run at 60 fps. It runs great on my New 3DS too, though I haven't measured the frame rate there or played it from start to finish.

The source is now on GitHub, with instructions for building and running it. There's no ready-made download, and you need your own copy of the game. The original project has no license, and its author asks that the code isn't used commercially.
