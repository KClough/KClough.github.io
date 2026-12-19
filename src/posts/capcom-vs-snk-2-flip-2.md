---
title: A 32-bit Capcom vs. SNK 2 on a 64-bit handheld
date: 2026-12-15
platform: linux-handhelds
summary: Building the decompiled arcade game for 32-bit ARM, and finding out why it ran at 43 fps.
state: Personal build
tested: Retroid Pocket Flip 2
builton: { text: cvs2-naomi-dc by Paul Connolly, url: "https://github.com/gibletto/cvs2-naomi-dc" }
---
The Capcom vs. SNK 2 decompilation only builds as a 32-bit program, because the game stores memory addresses in 32 bits. Its Linux release is for PCs. The Retroid Pocket Flip 2 is a 64-bit ARM device.

ROCKNIX, the Linux system I run on it, happens to include a 32-bit ARM library set. So we built the game for 32-bit ARM, added its own copy of SDL 3, and it started.

## 43 frames a second

It ran at about 43 fps with garbled sound. Turning sound off made no difference. Neither did turning off vsync, or changing the display system. The delay was in handing finished frames to the screen through the 32-bit Vulkan driver.

Switching the renderer to OpenGL fixed it. Over a minute and 14 seconds, the Japanese arcade version held 59.94 fps with no late frames. The Dreamcast version held 59.93.
