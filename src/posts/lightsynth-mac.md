---
title: Jeff Minter's light synths on the Mac
date: 2026-12-12
platform: mac
summary: A native Mac port of the Lightsynth Collection, and a camera that puts the lightshow behind you in video calls.
state: Port merged, camera in review
tested: M4 Pro Mac
builton: { text: Lightsynth Collection, url: "https://github.com/jedeyesniv-art/Lightsynth-Collection" }
links:
  - { text: "Mac port (1)", url: "https://github.com/jedeyesniv-art/Lightsynth-Collection/pull/1" }
  - { text: "Lightsynth Camera (2)", url: "https://github.com/jedeyesniv-art/Lightsynth-Collection/pull/2" }
image: lightsynth.jpg
---
The Lightsynth Collection gathers Jeff Minter's light synthesizers from 1984 to 2005, from Psychedelia on the Commodore 64 to Neon on the Xbox 360. They play along with your music. The collection was made for Windows, and it now runs natively on Apple silicon.

{% shot "lightsynth.jpg", "The Lightsynth Collection launcher with Psychedelia selected between other light synths", "The launcher on the Mac." %}

## Hearing the music

The synths listen to whatever the Mac is playing through a feature Apple added in macOS 14.2, so there's no audio driver to install.

Neon is the Xbox 360 program, recompiled. On the Mac it draws through Metal at 60 fps. When the maintainer released version 2.0 partway through, we rebuilt the port on top of it, which cut the app from about 100 MB to 56 MB.

{% shot "vlm.jpg", "A burst of purple and blue squares radiating from the centre of a black screen", "The Virtual Light Machine." %}

## Lightsynth Camera

The second part is a virtual camera. Pick it in Zoom or FaceTime, and it cuts you out of your webcam picture and puts you in front of the running lightshow. The webcam only turns on while something is watching.

On macOS 26 it leaves call apps out of the audio it listens to, so the lights follow the music and not the voices. It has been through a real Zoom call.
