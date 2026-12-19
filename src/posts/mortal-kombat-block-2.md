---
title: Mortal Kombat's button that does nothing useful
date: 2026-12-13
platform: emulation
summary: FBNeo offered a second Block button that couldn't do special moves. Checking it on 19 versions led to its removal.
state: Fixed in FBNeo by the maintainer
tested: 19 versions of the arcade game
builton: { text: FBNeo, url: "https://github.com/finalburnneo/FBNeo" }
links:
  - { text: "Our pull request (1134)", url: "https://github.com/libretro/FBNeo/pull/1134" }
  - { text: "The fix", url: "https://github.com/finalburnneo/FBNeo/commit/bd9b8c0b447dc052f44e176e70e9d5524a943b15" }
---
In FBNeo, the first Mortal Kombat listed two Block buttons. They look interchangeable, but Sub-Zero's slide only works with the first. Map the second one and special moves that use Block quietly stop working.

I suggested relabelling it. The maintainer asked a fair question: had I tested every version of the game?

So we wrote a small program that runs the emulator without a window. For each version it inserts a coin, picks Sub-Zero and saves the moment the fight starts. From that same moment it tries the slide with each Block button.

In all 19 versions we could load, Block did the slide and Block 2 never did.

The maintainer then found a better answer than mine. The original cabinet never had that button, so FBNeo no longer lists it. My pull request was closed in favor of that fix.
