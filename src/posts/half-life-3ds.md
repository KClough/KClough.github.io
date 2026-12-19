---
title: Half-Life on a current engine
date: 2026-11-13
platform: 3ds
summary: Moving the 3DS version of Half-Life from a 2019 engine to today's Xash3D FWGS, with stereo 3D.
state: Work in progress, not published
tested: New 3DS and the Azahar emulator
builton: { text: Xash3D FWGS, url: "https://github.com/FWGS/xash3d-fwgs" }
image: halflife.png
---
masterfeizz's Xash3DS runs Half-Life on the 3DS, using a version of the Xash3D engine from 2019. I had a list of things to fix: hangs when loading and quitting, crashes after dying, awkward controls, and no support for the files from Half-Life's 25th anniversary update.

Patching the old engine was one way. We ported the current one instead, Xash3D FWGS, so that years of other people's fixes came with it.

{% shot "halflife.png", "A white laboratory corridor in Half-Life with pipes overhead", "The FWGS port in the emulator." %}

It runs on the console, loads the anniversary files, and uses the 3D slider.

## Stutters

Most of the hitches on the first hardware run came from storage. The engine keeps asking whether files exist, and on the 3DS each question is slow. That was about 60% of loading time. The port now remembers what's in each folder. Animations also load up front, so monsters don't cause a pause the first time they move.

We also enlarged the menus and added labelled touch buttons. The code isn't published yet.
