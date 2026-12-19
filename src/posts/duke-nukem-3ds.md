---
title: Duke Nukem 3D in stereo
date: 2026-11-14
platform: 3ds
summary: A stereo 3D experiment for the GPU version of Duke on the 3DS, tuned from what felt wrong on the console.
state: Experiment, not published
tested: New 3DS for the first version, Azahar for the second
builton: { text: EDuke32 for 3DS by AlexanderV387, url: "https://github.com/AlexanderV387/NBlood" }
image: duke-l.png
---
This is the same idea as [Descent](/descent-3ds/) and [Quake](/quake-3ds/), applied to the 3DS version of Duke Nukem 3D. With the slider up, the rooms are drawn once for each eye and the HUD stays flat on the screen.

{% stereo "duke", "Duke on the rooftop at the start of Hollywood Holocaust, pistol in hand, with lit buildings behind", "Both eyes of the opening rooftop." %}

I played the first version on the console. The depth felt right apart from two things:

- **Walls came out further than the gun.** Standing close to one pushed it up to 35 pixels out of the screen. Anything nearer than a set distance now stops coming forward.
- **Garbage at the left edge.** Moving each eye's picture sideways left a thin strip nobody had drawn. Each eye is now zoomed in just enough to cover it.

Both fixes work in the emulator. I haven't played that version on the console yet, and the frame rate with 3D on is still unmeasured.
