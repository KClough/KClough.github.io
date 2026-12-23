---
title: "PuebloCTR: a brightness slider that works"
date: 2026-12-10
platform: 3ds
summary: The Brightness option did nothing in this New 3DS port of a 2005 GameCube game. Now it does.
state: Released in version 0.2
tested: Azahar emulator by us, New 3DS by the author
builton: { text: PuebloCTR by lonelyversemaker, url: "https://github.com/lonelyversemaker/PuebloCTR" }
links:
  - { text: "Pull request 9", url: "https://github.com/lonelyversemaker/PuebloCTR/pull/9" }
---
PuebloCTR ports a 2005 GameCube game to the New 3DS. Its options menu has a Brightness setting, but moving it changed nothing.

The GameCube applied brightness in an unusual place: while copying the finished picture to the screen. The port draws to the screen its own way, so that step was missing. We added it back as one last pass over the picture, using the values the game already calculates.

To check it, we compared pictures taken at both ends of the setting with an unchanged run. The darkest came out at 0.53 times normal brightness and the brightest at 1.72 times.

The author took the change into the port with two small adjustments and tested it on a New 3DS. At the default brightness it shouldn't cost anything. It shipped in [version 0.2](https://github.com/lonelyversemaker/PuebloCTR/releases/tag/v0.2.0), so the pull request was closed, not merged.
