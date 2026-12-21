---
title: Doom and Strife in stereo
date: 2026-11-15
platform: 3ds
summary: The 3D slider for Crispy Doom on the 3DS, without redrawing a single menu.
state: In review
tested: New 3DS and the Azahar emulator
builton: { text: Crispy Doom for 3DS by AlexanderV387, url: "https://github.com/AlexanderV387/crispy-doom" }
links:
  - { text: "Doom, pull request 1", url: "https://github.com/AlexanderV387/crispy-doom/pull/1" }
  - { text: "Strife, pull request 2", url: "https://github.com/AlexanderV387/crispy-doom/pull/2" }
image: doom-l.png
---
Doom draws its world in vertical strips and isn't true 3D, but it can still be drawn from two positions. With the slider up, the port renders the view once for each eye.

{% stereo "doom", "The first room of Doom's E1M1 with the pistol raised", "Both eyes of E1M1. The far wall sits behind the screen and the pistol in front." %}

{% shots "Doom's own demos, played back in the emulator.", "doom-demo-1.png", "Reloading the shotgun on stone steps, with monsters waiting in the hall ahead", "doom-demo-2.png", "Reloading the shotgun in a storeroom of UAC crates while an enemy approaches" %}

## Menus for free

Menus, messages and the status bar should stay flat. Rather than change each one, the port compares the finished picture with the plain 3D view. Any pixel that still matches gets swapped for the right eye's version. Anything else must be a menu or the HUD, so it stays where it is.

## A shaky gun

Crispy Doom smooths the weapon's sway between frames and remembers where it was. Drawing it twice confused that memory, and the gun shook in one eye by up to 5 pixels. Moving it apart after the smoothing step, not before, keeps it steady.

Strife runs on the same engine and gets the same treatment.

{% stereo "strife", "A Strife guard walking past metal tanks, seen over the player's gloved hand", "Strife in both eyes." %}

{% shots "Strife's demo, played back in the emulator.", "strife-demo-1.png", "Fighting an armored guard with the dagger, next to metal tanks", "strife-demo-2.png", "A man standing behind a counter of glowing green circuitry" %}

There's a 3D Depth setting in the menu, from off to 5.
