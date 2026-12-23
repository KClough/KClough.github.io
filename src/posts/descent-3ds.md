---
title: Descent on the 3DS, using a 1995 VR headset mode
date: 2026-11-16
platform: 3ds
summary: GPU rendering, working controls and stereo 3D for Descent, with Descent II following.
state: Work in progress, download available
tested: New 3DS
builton: { text: DXX-3DS by Ross Meikleham, url: "https://github.com/RossMeikleham/DXX-3DS" }
links:
  - { text: "KClough/DXX-3DS, branch n3ds", url: "https://github.com/KClough/DXX-3DS/tree/n3ds" }
  - { text: "Download (.3dsx)", url: "https://github.com/KClough/DXX-3DS/releases" }
  - { text: "Controls, pull request 3", url: "https://github.com/RossMeikleham/DXX-3DS/pull/3" }
  - { text: "GPU and stereo, pull request 5", url: "https://github.com/RossMeikleham/DXX-3DS/pull/5" }
image: descent-1.png
---
Descent supported VR headsets in 1995, so its engine already knows how to draw the mine once for each eye. The 3DS port didn't use that. Now the 3D slider does.

{% shot "descent.png", "A mine tunnel in Descent with yellow and black hazard stripes and a green targeting reticle", "Descent drawn by the 3DS's GPU." %}

## The ship that spun on its own

First, the port had to be playable. The ship slowly rolled by itself, and the cause was a good one. An unassigned mouse axis was stored as number 255, and the game used it to read past the end of a three-item list. What it found there was the lighting data, so the ship rolled according to how bright the room was.

The same pull request adds:

- controls for the C-stick and the extra shoulder buttons
- a menu for saving and loading, which the 3DS had no button for
- a touch panel with your shields, weapons and keys
- fixes for several ways the game could hang when closed

## Onto the GPU

The original port drew every polygon on the processor. I expected doing that twice for stereo to be too slow, so Descent now uses the GPU. On the console it's smoother than before, with 3D on or off, though I haven't measured by how much.

The real hardware showed problems the emulator hid. Parts of the screen were bright green, because the emulator clears memory that the console doesn't.

{% shots "Fights from recorded demos, played back in the emulator.", "descent-1.png", "Green plasma shots flying down a rocky mine tunnel between yellow lights", "descent-2.png", "A burst of green smart missile fragments in a dark cavern", "descent-3.png", "A robot and other lights at the far end of a mine tunnel, next to an open door" %}

Descent II has the same renderer, stereo and a touch panel with weapon icons and Guide-Bot commands.

## Try it

The pull requests haven't been merged, and the original project hasn't changed since 2018, so there are now ready-made .3dsx files for both games on the [Releases page](https://github.com/KClough/DXX-3DS/releases) of my fork. They need a New 3DS and the data files from your own copy of each game; the release notes say where they go. Both games have run in 3D on the console. Descent II's touch panel has only been checked in the emulator, and I haven't played either game from start to finish.
