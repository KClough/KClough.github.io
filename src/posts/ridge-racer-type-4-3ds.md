---
title: Ridge Racer Type 4, running natively on a 3DS
date: 2026-12-19
platform: 3ds
summary: The PlayStation game's machine code, translated to C and running at full speed on a New 3DS, with sound and stereo 3D.
state: Work in progress, tools available
tested: New 3DS
links:
  - { text: "KClough/ridge-racer-type-4-3ds", url: "https://github.com/KClough/ridge-racer-type-4-3ds" }
image: r4-race-1.png
---
R4 runs on a New 3DS without emulating the PlayStation's processor. A translator we wrote reads the code off the disc and turns it into plain C, which is compiled for the 3DS like any other program.

That was the third attempt:

1. **An existing PC recompilation.** It ran at about 9% of real time on the 3DS. Profiling on the Mac showed why: the game's own code took only 3% of the time, and modelling the PlayStation's timing took 32%.
2. **An emulator.** [BreadBox](https://github.com/BreadChaser/BreadBox) already runs R4 on a New 3DS and has a stereo mode. We tuned its depth for R4, but the frame rate fell as low as 17 with the 3D slider up.
3. **Our own translator.** It drops the timing model completely. Calls into Sony's libraries go to native code where that's simpler, and the drawing goes through the graphics layer from the [WipEout XL port](/wipeout-xl-3ds/).

{% stereo "r4-bb", "R4's Helter Skelter track from the driver's seat, with the rear-view mirror and speedometer", "Attempt two: both eyes of R4 in BreadBox, from an emulator on the Mac." %}

{% shots "The native version in widescreen, showing the game's own demo race in the emulator.", "r4-race-1.png", "Close-up of a red and blue race car with the number 83 on its door", "r4-race-2.png", "A yellow and red car leading another through a night-time curve", "r4-race-3.png", "Two cars sweeping through a tunnel lit in orange" %}

## Getting to full speed

R4 draws 30 pictures a second. The first race on the console ran at 75 to 100% of full speed. Replacing the code that stands in for the PlayStation's geometry chip brought it to 100% for a whole lap.

Sound then cost some of that speed back. It took a cheaper reverb, a write queue and a move to another core to recover it. Music now reads ahead from the SD card on its own thread.

A later pass borrowed two lessons from the WipEout XL port. The sound mixer used to let go of its lock and grab it straight back, so the game could wait on it. It now steps aside when the game is waiting. The timing log is now written on a background thread, though writes to a large SD card can still stall for a second or two, so logging stays off for normal play.

## Two screens

Races fill the wide top screen, with the speedometer where the game puts it. The bottom screen shows the lap times and the course map at twice its size. A tap moves the speedometer down and back.

## Stereo

Every corner of every polygon keeps the depth the game calculated for it, and each eye is drawn from that depth. Two bugs took longer than the feature itself:

- **The HUD jittered.** Its sprites were picking up the depth of whatever 3D point happened to land on the same pixel.
- **Holes opened at the screen edges in tunnels.** The game skips polygons just outside its own view, but each eye sees a little past that. The translator now widens those checks while the slider is up.

Both are confirmed fixed on the console.

## What's left

In the latest timed runs on the console, races hold full speed. Memory card saves work there too, and a Grand Prix no longer hangs after the new-car screen: the game was asking for a file while the music still streamed, and the position moved under it. I haven't played it from start to finish, and a 60 fps mode is planned but not started.

The translated code comes straight from the game disc, so the finished build won't be released. The tools are on GitHub instead. They contain none of the game's code, and make the 3DS version from your own disc on your own computer.
