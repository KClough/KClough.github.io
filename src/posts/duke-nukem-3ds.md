---
title: Duke Nukem 3D in stereo
date: 2026-11-14
platform: 3ds
summary: Stereo 3D for the GPU version of Duke on the 3DS, tuned from what felt wrong on the console.
state: Work in progress, source available
tested: New 3DS and the Azahar emulator
builton: { text: EDuke32 for 3DS by AlexanderV387, url: "https://github.com/AlexanderV387/NBlood" }
links:
  - { text: "KClough/NBlood, branch stereo-3d", url: "https://github.com/KClough/NBlood/tree/stereo-3d" }
  - { text: "Stereo 3D, pull request 1", url: "https://github.com/AlexanderV387/NBlood/pull/1" }
image: duke-l.png
---
This is the same idea as [Descent](/descent-3ds/) and [Quake](/quake-3ds/), applied to the 3DS version of Duke Nukem 3D. With the slider up, the rooms are drawn once for each eye and the HUD stays flat on the screen.

{% stereo "duke", "Duke on the rooftop at the start of Hollywood Holocaust, pistol in hand, with lit buildings behind", "Both eyes of the opening rooftop." %}

I played the first version on the console. The depth felt right apart from two things:

- **Walls came out further than the gun.** Standing close to one pushed it up to 35 pixels out of the screen. Anything nearer than a set distance now stops coming forward.
- **Garbage at the left edge.** Moving each eye's picture sideways left a thin strip nobody had drawn. Each eye is now zoomed in just enough to cover it.

{% shot "duke-red-light.png", "The start of Red Light District, under a glowing red and yellow ceiling, pistol in hand", "The start of the second level, Red Light District, in the emulator." %}

The version with both fixes works well on my New 3DS. I haven't measured the frame rate with 3D on, or played the game from start to finish.

The source is on GitHub. There's no ready-made download, and you need your own copy of the game.
