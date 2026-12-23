---
title: "Road Rash: Jailbreak on the 3DS"
date: 2026-12-20
platform: 3ds
summary: An early port of the decompiled PlayStation game, racing at about 40 fps on a New 3DS, with shadows that needed fixing for 3D.
state: Work in progress, source available
tested: New 3DS and the Azahar emulator
builton: { text: roadrash-jailbreak-decomp by toxicUnicorn, url: "https://github.com/toxicUnicorn/roadrash-jailbreak-decomp" }
links:
  - { text: "KClough/roadrash-jailbreak-decomp, branch n3ds", url: "https://github.com/KClough/roadrash-jailbreak-decomp/tree/n3ds" }
image: rrj-l.png
---
Road Rash: Jailbreak came out on the PlayStation in 2000. A fan project has now turned the whole game back into C code, with ports to Windows and the Switch. This one adds the New 3DS, with the 3D slider controlling real depth.

{% stereo "rrj", "A rider in a yellow jacket on a wide city road, with a long shadow on the asphalt", "Both eyes of a race, captured in the emulator." %}

## The crash the emulator didn't show

Races ran for minutes in the emulator. On the console, the first one crashed while loading.

The game reads some tables of 16-bit numbers two at a time. The PlayStation's compiler always placed them where that was safe; ours didn't. The 3DS stops a program that does this, and the emulator lets it through. The build now places them the way the PlayStation did, and a special test build reports any that are left.

{% shots "Two more moments from races in the emulator.", "rrj-race-1.png", "Chasing another bike on a city road, with a right-turn sign ahead", "rrj-race-2.png", "A rider passing an oncoming car on a wide road lined with shops" %}

## Floating shadows

With the slider up, the shadows looked wrong. They are flat shapes drawn over the road, which is fine on a TV. In 3D each one needs a depth, and the port was guessing it from the position on screen.

The fix was to use the exact depth the game calculates for every corner. That took some care, because the game measures bikes, nearby road and scenery in different units. In the emulator, shadows now sit within about 3% of the road's depth. Two overlapping parts of a shadow also no longer darken the road twice.

The same exact positions stop the textures from bending and wobbling as they did on the PlayStation.

## Speed

Races average about 40 fps on the console, and range from 28 to 56. The log shows why: the processor core that prepares the drawing and the graphics chip mostly take turns. Getting them to work at the same time is the next job.

It isn't finished. Saving, sleep mode and going through every race type still need testing on the console, and multiplayer hasn't been tried. It's made for the New 3DS, and I haven't tested it on an original 3DS. You need your own disc image of the US version, and for now you have to build it yourself.
