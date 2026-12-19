---
title: "Blake Stone: turning with the second stick"
date: 2026-11-18
platform: 3ds
summary: The New 3DS's C-stick and extra shoulder buttons now work in every control scheme.
state: Merged
tested: Host tests only when it was submitted
builton: { text: bstone-3ds by xXNukem, url: "https://github.com/xXNukem/bstone-3ds" }
---
The 3DS port of Blake Stone has three control schemes. The New 3DS's C-stick and its ZL and ZR buttons, also found on the Circle Pad Pro, did something different in each, and nothing at all in some.

Now they do the same job everywhere. The C-stick turns left and right, and ZL and ZR change weapon.

Holding a turn button and the stick together doesn't make you turn faster, and menus still ignore the stick. The in-game button guide is updated to match, along with the project's control tests.

This leaves two of the schemes identical. We kept both, so that settings people have already saved still work.
