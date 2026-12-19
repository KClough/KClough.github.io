---
title: Quake and Quake II in stereo
date: 2026-11-15
platform: 3ds
summary: Fixing Quake's double shotgun, then giving Quake II the same treatment.
state: In review
tested: New 3DS and the Azahar emulator
builton: { text: ctrQuake and Quake2CTR by masterfeizz, url: "https://github.com/masterfeizz/ctrQuake" }
links:
  - { text: "Quake (41)", url: "https://github.com/masterfeizz/ctrQuake/pull/41" }
  - { text: "Quake II (8)", url: "https://github.com/masterfeizz/Quake2CTR/pull/8" }
  - { text: "Graphics library (picaGL 6)", url: "https://github.com/masterfeizz/picaGL/pull/6" }
image: quake-after.png
---
The 3DS version of Quake already had a stereo mode, but the gun was so close to the camera that each eye saw it in a different place. You got two shotguns.

{% shot "quake-before.png", "A Quake corridor as a red and cyan overlay, with two separate gun barrels", "Before: both eyes overlaid in red and cyan. The gun splits in two." %}

{% shot "quake-after.png", "The same corridor, with the two gun barrels almost overlapping", "After: one gun, just in front of the screen, with the corridor behind it." %}

Now both eyes agree on one solid gun. The HUD and crosshair float slightly in front of it, so they never cut into the weapon.

The Quake pull request also adds circle pad and C-stick controls to the GPU version, which only had buttons, and plays the soundtrack from Ogg files.

## Quake II

Quake II draws in 3D the same way, with one extra catch. The game rebuilt the scene for each eye, and that moved the player slightly each time. While you walked, the second eye was about 30 units off. The scene is now built once and used for both.

## Underneath

Both games draw through picaGL, which turns OpenGL calls into 3DS ones. It needed two changes: a way to draw to each eye, and a fix for off-centre views, which moved the picture up and down instead of left and right. Nothing had used one before.

All three pull requests are open. The Quake games depend on the picaGL one.
