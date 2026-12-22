---
title: WipEout XL on the 3DS
date: 2026-12-15
platform: 3ds
summary: A steady 30 fps with stereo 3D, widescreen, smooth textures and a race display on the bottom screen.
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

With all of it turned on, and the 3D slider up, races first ran at about 85% of full speed on the console.

{% shot "xl-start.png", "A ship crossing the checkered start line, with a Red Bull billboard and striped pillars ahead", "The start line in widescreen, captured in the emulator." %}

## Getting to a steady 30

The game draws 30 pictures a second, and I had thought the port was close enough. Measured on the console with the 3D slider up, it managed about 25, and the heavy parts, like tunnels, felt it. So each change below was checked with a race on the console and a profile of where each second went.

- **Fewer, bigger draws.** Each small piece of texture was its own GPU texture, so almost every polygon became a separate draw, about 40,000 a second. In tunnels, the thread sending them to the GPU couldn't keep up. Packing the pieces into a few large shared textures lets neighbouring polygons go out together. Draws fell by about 40%, and that thread went from overloaded to about a quarter busy.
- **Sharing a lock fairly.** The game and the sound mixer take turns at the sound chip's state. The mixer let go between short pieces of work but grabbed it straight back before the waiting game could wake up, so the game lost about 15% of its time waiting. The mixer now steps aside when the game is waiting.
- **Quicker 3D lookups.** For the 3D slider, every corner of every polygon looks up its real depth. A direct lookup by memory address replaced most of the hashing.
- **A quiet profiler.** The profile log itself caused a hitch every second, and a two-second freeze every half minute while the memory card found space for it. It now writes from a background thread.

Over three and a half minutes of racing on Valparaiso, the median is now 29.8 pictures a second, and the heaviest moments dip to about 24. On the console it feels locked at 30, smoother than I remember the PlayStation.

## Using both screens

Position, laps, checkpoint times and your weapon move to the bottom screen, along with touch buttons to change the music. The speedometer, race alerts, the pause menu and results stay on top.

{% shot "xl-bottom.png", "The bottom screen: position 12 of 12, lap 1 of 2, a checkpoint timer, and previous and next buttons around a Chemical Brothers track", "The bottom screen during a race." %}

## Stereo

{% stereo "xl", "A ship heading towards an overhead gantry in WipEout XL", "Both eyes of the same frame." %}

An early version let the ship pop out of the screen, which was uncomfortable. Nothing comes forward of the screen now.

## On the RG DS Plus

We also built it for the Anbernic RG DS Plus, where it runs well at 30 fps and double resolution. A two-screen version worked in test captures but was slow and garbled on the device, so we went back to one screen.
