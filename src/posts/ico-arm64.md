---
title: ICO on ARM handhelds
date: 2026-10-09
platform: linux-handhelds
summary: A native 64-bit ARM Linux build of the ICO PC port, made and tested on a Retroid Pocket Flip 2.
state: Merged
tested: Retroid Pocket Flip 2
builton: { text: ico-pc by nathanialf, url: "https://github.com/nathanialf/ico-pc" }
links:
  - { text: "ARM64 Linux build (44)", url: "https://github.com/nathanialf/ico-pc/pull/44" }
---
ico-pc turns the decompiled PlayStation 2 game into a native program. It had Windows, PC Linux and Android versions, but nothing for Linux handhelds with ARM processors. Running the PC version there means translating every instruction.

Most of the work was in the tools, not the game. Microsoft's shader compiler has no ARM Linux download, so the build compiles it from source. All 54 shaders it produces are byte-for-byte the same as the PC build's.

On the Flip 2 it plays at double resolution, with sound and the gamepad working. The project now builds the ARM version automatically, so it won't quietly break.
