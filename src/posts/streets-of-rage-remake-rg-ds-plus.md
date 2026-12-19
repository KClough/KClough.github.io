---
title: 32-bit games on a system with no 32-bit libraries
date: 2026-12-03
platform: linux-handhelds
summary: Streets of Rage Remake brings its own small runtime to BananaOS.
state: Personal build
tested: Anbernic RG DS Plus
builton: { text: PortMaster, url: "https://portmaster.games" }
---
The Linux handheld version of Streets of Rage Remake is a 32-bit program. BananaOS on the RG DS Plus is 64-bit only, and lists 32-bit games as unsupported.

The kernel can still run 32-bit code. What's missing is everything around it. So the game now travels with its own small runtime: the loader and libraries from Debian, a graphics driver, and a copy of SDL built with BananaOS's patches so it finds the right screen and buttons.

The launcher starts the game through that loader, and nothing in the system changes. Need for Speed II SE uses the same runtime, and other 32-bit ports could too.

It works on the handheld. Saves came across from my other one.
