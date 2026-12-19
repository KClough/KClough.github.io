---
title: Small fixes to BananaOS
date: 2026-12-12
platform: linux-handhelds
summary: Per-system screen filters, games that kept playing with the lid shut, and updates from a fork.
state: Four merged, two in review
tested: Anbernic RG DS Plus
builton: { text: BananaOS, url: "https://github.com/Bananalinux/BananaLinux" }
links:
  - { text: "Screen filters (363)", url: "https://github.com/Bananalinux/BananaLinux/pull/363" }
  - { text: "Sleep (456)", url: "https://github.com/Bananalinux/BananaLinux/pull/456" }
  - { text: "Update source (500)", url: "https://github.com/Bananalinux/BananaLinux/pull/500" }
  - { text: "Bottom screen (504)", url: "https://github.com/Bananalinux/BananaLinux/pull/504" }
---
BananaOS is a light Linux system for Anbernic's two-screen handhelds. These are changes I wanted on my own RG DS Plus and sent back.

- **The right screen filter for each system.** The filter was one setting for everything, so a Game Boy and a Super Nintendo had to look the same. The new "Display appropriate" choice gives handheld games an LCD look and console games a CRT look.
- **Games that didn't pause.** With the lid shut on the charger, AM2R's music kept playing. Sleep was pausing the script that started the game, and not the game itself.
- **A dark bottom screen.** The system turned off the bottom screen's light for every ported game, even ones that draw on it. It now checks once a second whether the game is using that screen.
- **Updates from a fork.** One line in the settings file points the updater at another GitHub repository. My handheld can now install my own builds from the normal Updates page.

Two more changes are waiting for review. They make the in-game menu and volume display follow your chosen accent color, in [BananaFront](https://github.com/Bananalinux/BananaFront/pull/5) and [SuperDrastic](https://github.com/Bananalinux/SuperDrastic/pull/41).
