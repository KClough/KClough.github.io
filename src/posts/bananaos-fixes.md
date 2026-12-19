---
title: Small fixes to BananaOS
date: 2026-12-12
platform: linux-handhelds
summary: Per-system screen filters, games that kept playing with the lid shut, and updates from a fork.
state: Merged
tested: Anbernic RG DS Plus
builton: { text: BananaOS, url: "https://github.com/Bananalinux/BananaLinux" }
---
BananaOS is a light Linux system for Anbernic's two-screen handhelds. These are changes I wanted on my own RG DS Plus and sent back.

- **The right screen filter for each system.** The filter was one setting for everything, so a Game Boy and a Super Nintendo had to look the same. The new "Display appropriate" choice gives handheld games an LCD look and console games a CRT look.
- **Games that didn't pause.** With the lid shut on the charger, AM2R's music kept playing. Sleep was pausing the script that started the game, and not the game itself.
- **A dark bottom screen.** The system turned off the bottom screen's light for every ported game, even ones that draw on it. It now checks once a second whether the game is using that screen.
- **Updates from a fork.** One line in the settings file points the updater at another GitHub repository. My handheld can now install my own builds from the normal Updates page.
