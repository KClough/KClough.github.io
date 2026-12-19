---
title: "SuperDrastic: help and color for the DS menu"
date: 2026-12-15
platform: linux-handhelds
summary: Ask questions about a DS game from its own menu, and a menu that matches your theme.
state: In review
tested: Anbernic RG DS Plus
builton: { text: SuperDrastic, url: "https://github.com/Bananalinux/SuperDrastic" }
links:
  - { text: "Ask, pull request 63", url: "https://github.com/Bananalinux/SuperDrastic/pull/63" }
  - { text: "Accent color, pull request 41", url: "https://github.com/Bananalinux/SuperDrastic/pull/41" }
---
SuperDrastic is home to BananaDS, the DS player in BananaOS. A DS game needs both of the handheld's screens, so there's no spare one for [Ask](/bananaos-ask/), the helper we built for BananaOS. It had to go in the game's own menu.

Press Y in the menu to open it. You can pick a common question or type one with the buttons or the touchscreen. The question goes with a picture of both DS screens, and the game stays paused while you read.

Answers you pin are shared with the rest of BananaOS. On the handheld I've asked it questions in Metal Max 3. Dragging to scroll and pinning have only been checked in tests.

## The right yellow

The menu and the volume display were always banana yellow, whatever color you'd picked in settings. They now follow your accent color or theme.

That's a separate pull request. [BananaFront](/bananafront/) has the same fix.
