---
title: "BananaFront: a volume display in your color"
date: 2026-12-11
platform: linux-handhelds
summary: The in-game menu and pop-ups now follow the accent color you picked.
state: In review
tested: Anbernic RG DS Plus
builton: { text: BananaFront, url: "https://github.com/Bananalinux/BananaFront" }
links:
  - { text: "Pull request 5", url: "https://github.com/Bananalinux/BananaFront/pull/5" }
---
BananaFront runs Game Boy, NES, Super Nintendo and Mega Drive games on BananaOS. I had my handheld set to a blue theme, but changing the volume in a Game Boy Advance game brought up a bright yellow pill.

The colors were fixed when the program was built. BananaFront now reads your settings when it starts and works out the color the way BananaOS's main menu does. That covers the named colors, a theme's own accent, and whether the text on top should be dark or light.

If you've left it on yellow, nothing changes.
