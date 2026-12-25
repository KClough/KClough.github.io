---
title: WipEout 3 at native resolution on the RG DS Plus
date: 2026-12-19
platform: linux-handhelds
summary: The Remastered renderer at the full 1024×768 on a small handheld, close to 30 fps, with the music on the bottom screen.
state: Available in my fork, rumble setting merged
image: wipeout-3-rgds-music.jpg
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

Measured over whole demo laps with the game's frame log, races average 27.5 fps against the 30 fps limit. Most of the time the picture keeps up; about one frame in four is late, and the close-up trackside camera drops furthest, to between 23 and 28.

Later we looked for more. On this GPU the track takes 8 to 13 ms of a frame, the 3D models 5 to 7, the see-through effects 4 to 6, and the sky and the HUD about 3 each. Two more ideas, letting the models skip their own depth writes and drawing see-through faces only once, saved nothing measurable, so they were dropped.

## The music on the bottom screen

The bottom screen now shows the music, laid out like the 3DS version: the track, the time, the song and the artist, and PREV, RANDOM and NEXT to tap. Tapping RANDOM switches it to REPEAT. A pick lasts one race, and otherwise every race starts on a random song. The pop-ups that named the song at the start of a race are gone.

{% shot "wipeout-3-rgds-music.jpg", "The music page: track 10 of 13, Pirhana by Sasha, with PREV, RANDOM and NEXT buttons", "The bottom screen during a race." %}

The page is drawn only when something on it changes, and frame rates were the same with it on and off. I checked the taps with a script; it hasn't been tried by hand yet.

## Rumble

The original game's vibration setting can't be reached from ship3out's new menus, so rumble couldn't be turned off. We added an on/off setting for each player and sent it upstream, and hueponik has merged it into ship3out.
