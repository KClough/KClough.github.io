---
title: Quake in stereo
date: 2026-11-15
platform: 3ds
summary: Fixing the double shotgun in the 3DS version of Quake.
state: Work in progress, download available
tested: New 3DS and the Azahar emulator
builton: { text: ctrQuake by masterfeizz, url: "https://github.com/masterfeizz/ctrQuake" }
links:
  - { text: "KClough/ctrQuake, branch n3ds", url: "https://github.com/KClough/ctrQuake/tree/n3ds" }
  - { text: "Download (.3dsx)", url: "https://github.com/KClough/ctrQuake/releases" }
  - { text: "Pull request 41", url: "https://github.com/masterfeizz/ctrQuake/pull/41" }
image: quake-after.png
---
The 3DS version of Quake already had a stereo mode, but the gun was so close to the camera that each eye saw it in a different place. You got two shotguns.

{% shot "quake-before.png", "A Quake corridor as a red and cyan overlay, with two separate gun barrels", "Before: both eyes overlaid in red and cyan. The gun splits in two." %}

{% shot "quake-after.png", "The same corridor, with the two gun barrels almost overlapping", "After: one gun, just in front of the screen, with the corridor behind it." %}

Now both eyes agree on one solid gun. The HUD and crosshair float slightly in front of it, so they never cut into the weapon.

{% shots "Flat views of the GPU version, from the emulator.", "quake-play-1.png", "Three enemies waiting at the end of a brown stone corridor, seen over a grenade launcher", "quake-play-2.png", "A metal hall with a raised walkway, seen over the shotgun" %}

The pull request also adds circle pad and C-stick controls to the GPU version, which only had buttons, and plays the soundtrack from Ogg files.

It needs the stereo support we added to [picaGL](/picagl-3ds/), the graphics library it draws with. [Quake II](/quake-2-3ds/) got the same treatment.

## Try it

The pull request hasn't been merged, and the original project hasn't changed since 2020, so there's now a ready-made .3dsx on the [Releases page](https://github.com/KClough/ctrQuake/releases) of my fork. It needs a New 3DS and your own Quake data files; the release notes say where they go. I played an earlier build of the 3D and the new controls on the console. The music and the HUD depth have only been checked in the emulator, and I haven't played the game from start to finish.
