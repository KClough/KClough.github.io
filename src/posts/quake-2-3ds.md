---
title: Quake II in stereo
date: 2026-11-15
platform: 3ds
summary: The 3D slider for Quake II on the 3DS, and a second eye that wandered off while you walked.
state: Work in progress, download available
tested: New 3DS and the Azahar emulator
builton: { text: Quake2CTR by masterfeizz, url: "https://github.com/masterfeizz/Quake2CTR" }
links:
  - { text: "KClough/Quake2CTR, branch n3ds", url: "https://github.com/KClough/Quake2CTR/tree/n3ds" }
  - { text: "Download (.3dsx)", url: "https://github.com/KClough/Quake2CTR/releases" }
  - { text: "Pull request 8", url: "https://github.com/masterfeizz/Quake2CTR/pull/8" }
image: quake2-1.png
---
Quake II already had code for drawing one picture per eye, left over from stereo glasses on the PC. The 3DS port didn't use it. Now the 3D slider does, and a new setting controls how strong the effect is.

{% shots "Quake II's own demos, played back in the emulator with the slider down.", "quake2-1.png", "A soldier on a ledge under a red sky, seen over the player's gun", "quake2-2.png", "Firing the chaingun at an enemy in a dark orange hallway" %}

As in [Quake](/quake-3ds/), the gun needed its own treatment. It's so close to the camera that each eye would see it in a different place, so it's drawn as one solid object just in front of the screen.

## The wandering eye

The original stereo code rebuilt the scene for each eye. Rebuilding it also moved the player's predicted position, so while you walked, the second eye was about 30 units away from where it should have been.

The scene is now built once and used for both eyes. The bug is in the original stereo code, so it probably affected other systems too.

With the slider down, the game still draws once in the sharper 800-pixel mode, so having the option shouldn't slow it down. The change needs the stereo support we added to [picaGL](/picagl-3ds/).

## Try it

The pull request hasn't been merged, and the original project hasn't changed since 2022, so there's now a ready-made .3dsx on the [Releases page](https://github.com/KClough/Quake2CTR/releases) of my fork. It needs a New 3DS and your own Quake II data; the release notes say where it goes. An earlier build of the 3D looked good on the console. Later fixes, like the HUD floating in front of the gun, have only been run in the emulator, and I haven't played the game from start to finish.
