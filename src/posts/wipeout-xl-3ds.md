---
title: WipEout XL on the 3DS
date: 2026-12-15
platform: 3ds
summary: Widescreen, smooth textures, stereo 3D and a race display on the bottom screen.
state: Playable, source available
tested: New 3DS and the Azahar emulator
builton: { text: wipeout-xl-rewrite by Yash Singh, url: "https://github.com/Yash-Singh1/wipeout-xl-rewrite" }
links:
  - { text: "KClough/wipeout-xl-rewrite, branch n3ds", url: "https://github.com/KClough/wipeout-xl-rewrite/tree/n3ds" }
image: xl-wide.png
---
WipEout XL (2097 in Europe) now runs on the New 3DS, built from a rewrite based on the decompiled PlayStation game.

{% shot "xl-wide.png", "A ship on a banked track in WipEout XL, filling the wide 3DS screen", "The top screen in widescreen, with the speedometer moved to the corner." %}

## From software to the GPU

The first version drew everything on the processor and reached about 60 to 65% of full speed on the console. Moving the drawing to the 3DS's GPU brought the test track to about 95%. Moving it again, to a second core, made the flat picture full speed.

That left room for extras:

- **Widescreen.** The game only lists scenery for a 4:3 view, so the extra columns had gaps. The port gathers objects from nearby track sections to fill them.
- **Straight textures.** The PlayStation bends textures on large polygons. With real depth available, the port corrects that, with no measurable cost on the console.
- **Smoother edges and filtered textures**, which you can switch by tapping the bottom screen.

With all of it turned on, races ran at about 86% of full speed when we last profiled on the console. Some optimization has gone in since and hasn't been measured there.

{% shot "xl-start.png", "A ship crossing the checkered start line, with a Red Bull billboard and striped pillars ahead", "The start line in widescreen, captured in the emulator." %}

## Using both screens

Position, laps, checkpoint times and your weapon move to the bottom screen, along with touch buttons to change the music. The speedometer stays on top.

{% shot "xl-bottom.png", "The bottom screen: position 12 of 12, lap 1 of 2, a checkpoint timer, and previous and next buttons around a Chemical Brothers track", "The bottom screen during a race." %}

## Stereo

{% stereo "xl", "A ship heading towards an overhead gantry in WipEout XL", "Both eyes of the same frame." %}

An early version let the ship pop out of the screen, which was uncomfortable. Nothing comes forward of the screen now.

## On the RG DS Plus

We also built it for the Anbernic RG DS Plus, where it runs well at 30 fps and double resolution. A two-screen version worked in test captures but was slow and garbled on the device, so we went back to one screen.
