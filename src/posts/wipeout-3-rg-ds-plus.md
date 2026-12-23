---
title: WipEout 3 at native resolution on the RG DS Plus
date: 2026-12-19
platform: linux-handhelds
summary: Getting the Remastered renderer to hold 30 fps at 1024×768 on a small handheld, without lowering the resolution.
state: Available in my fork, rumble setting merged
tested: Anbernic RG DS Plus
builton: { text: ship3out by hueponik, url: "https://codeberg.org/hueponik/ship3out" }
links:
  - { text: "Source, rgds branch", url: "https://github.com/KClough/ship3out/tree/rgds" }
  - { text: "Rumble, pull request 4", url: "https://codeberg.org/hueponik/ship3out/pulls/4" }
---
Ship3out rebuilds WipEout 3: Special Edition for modern systems, with a Classic renderer and a sharper Remastered one. I wanted Remastered on the RG DS Plus at the screen's full 1024×768. We tried rendering at 768×576, and I ruled it out. The GPU work had to get cheaper instead.

Remastered needs Vulkan, so the game ships with its own build of Mesa's driver for the handheld's Mali GPU.

## Finding the time

We froze the game on its slowest frame and switched off parts of the drawing one by one. Each fix below leaves the picture identical, pixel for pixel.

| Change | Slowest frame |
|---|---|
| Starting point | 52.5 ms |
| Work out lens flare visibility once per corner, not once per pixel | 42.9 ms |
| Skip see-through faces in the pass that only draws solid ones | 35.3 ms |

A demo lap now holds 30 fps, except for the close-up trackside camera, which drops to between 23 and 28.

## Rumble

The original game's vibration setting can't be reached from ship3out's new menus, so rumble couldn't be turned off. We added an on/off setting for each player and sent it upstream, and hueponik has merged it into ship3out.
