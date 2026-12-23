---
title: The first WipEout on the 3DS
date: 2026-12-14
platform: 3ds
summary: phoboslab's WipEout rewrite with a new renderer for the 3DS, at 60 fps with the 3D slider up.
state: Work in progress, download available
tested: New 3DS and the Azahar emulator
builton: { text: wipeout-rewrite by phoboslab, url: "https://github.com/phoboslab/wipeout-rewrite" }
links:
  - { text: "KClough/wipeout-rewrite, branch n3ds", url: "https://github.com/KClough/wipeout-rewrite/tree/n3ds" }
  - { text: "Download (.3dsx)", url: "https://github.com/KClough/wipeout-rewrite/releases" }
image: wipeout-terramax.jpg
---
Before XL and WipEout 3, we started with the 1995 original. Dominic Szablewski's wipeout-rewrite is compact C with a clean split between the game and its renderer, so the port is mostly two new files: one that draws with the 3DS's GPU, and one for sound, files and controls.

{% stereo "wipeout", "The WipEout options menu with a ship turning behind the text", "The menu in both eyes. The text floats in front of the ship." %}

{% shots "Terramax, Karbonis V and Arridos IV in the emulator, at the 800x480 the port draws with the 3D slider down.", "wipeout-terramax.jpg", "A green and yellow ship heading for an uphill bend between green hills, under a blue sky", "wipeout-karbonis.jpg", "The ship approaching a tunnel, with fir trees and pagodas beside the track", "wipeout-arridos.jpg", "The ship racing through a canyon of striped orange rock" %}

## Depth in the menus

The stereo effect records one frame's drawing and plays it back once per eye. In the menus, the spinning ships poked through the text in front of them. Text drawn after a 3D model now sits nearer than the model does.

## The hole in the shield

With the cockpit view on, the shield had a gap straight ahead. This one wasn't a 3DS problem. The code meant to flip the shield's triangles to face inwards, but it swapped a corner with itself, so nothing changed and the GPU skipped them.

## A sharper picture

The first version drew 400x240 with unfiltered textures. With the 3D slider down, it now draws 800x480 and uses the screen's full 800 columns. With the slider up, each eye gets 400x480. The spare rows smooth the edges, and textures are filtered.

That looked better, but in 3D it ran at around 50 fps on my New 3DS. The new picture options weren't the cause: it was just as slow with them off. The game was waiting for the GPU to finish one frame before preparing the next. Now it prepares a frame while the GPU draws the last one.

Races run at 60 fps on my New 3DS, with the slider down or up. In 80 measured seconds with it up, two frames came late, apart from the pauses for loading.

## Music on the bottom screen

{% shot "wipeout-music.png", "The bottom screen, showing track 5 of 8, Messij by Cold Storage, with PREV, RANDOM and NEXT below", "The bottom screen in the emulator, with NEXT being tapped." %}

The bottom screen now shows the track and lets you change it. It uses the game's own font and menu background and little else. An early version had a progress gauge and pointing hands, and I took both out because WipEout's look is minimal.

Each race starts a random track. If you pick one, it lasts until that race ends.

## Try it

I haven't played it from start to finish. There's a ready-made .3dsx on the [Releases page](https://github.com/KClough/wipeout-rewrite/releases), so you don't have to build anything. You do need your own copy of the game, and the [instructions](https://github.com/KClough/wipeout-rewrite/blob/n3ds/src/n3ds/README.md#running-it) list the files and where they go. The original project has no license, and its author asks that the code isn't used commercially.
