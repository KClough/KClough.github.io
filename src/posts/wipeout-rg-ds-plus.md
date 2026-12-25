---
title: The first WipEout on the RG DS Plus, with the music on the bottom screen
date: 2026-12-25
platform: linux-handhelds
summary: phoboslab's WipEout rewrite built for the RG DS Plus at 60 fps, with the 3DS port's music page on the second screen.
state: Work in progress, source available
tested: Anbernic RG DS Plus
builton: { text: wipeout-rewrite by phoboslab, url: "https://github.com/phoboslab/wipeout-rewrite" }
links:
  - { text: "KClough/wipeout-rewrite, branch rgds", url: "https://github.com/KClough/wipeout-rewrite/tree/rgds" }
image: wipeout-rgds-race.jpg
---
The RG DS Plus already had WipEout through PortMaster, on one screen. This build uses both. It starts from the same code as my [3DS port](/wipeout-3ds/), with a new platform layer: SDL 3 straight on the display hardware, OpenGL ES 3 for the game, and sound through ALSA.

{% shot "wipeout-rgds-race.jpg", "The first seconds of a race, with a Feisar billboard over the track", "The top screen, at the full 1024×768." %}

## Two screens

SDL drives the top screen. The bottom one is driven directly, through the same display device, and gets a new picture only when the page changes, about once a second while a song plays. The page is the one from the 3DS: the track, the time, the song and the artist, and PREV, RANDOM and NEXT. Tapping RANDOM switches it to REPEAT. A pick lasts one race, a restart keeps it, and every new race starts on a random song different from the last.

{% shot "wipeout-rgds-music.jpg", "The music page: track 3 of 11, Cold Comfort by Cold Storage, with PREV, RANDOM and NEXT", "The bottom screen during a race." %}

One fix was needed: the display reads a picture from the top row down, and OpenGL draws from the bottom up, so the first version of the page came out upside down.

## Speed

Races run at 60 fps with the page showing, the slowest frame at 16.9 ms, apart from short pauses while a track loads. The taps were checked with a script and screen captures. I haven't played it through by hand yet.
