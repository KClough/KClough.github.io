---
title: Recording a cartridge's sound without the emulator it asked for
date: 2026-12-14
platform: 3ds
summary: Virtuous Speedway's build needs a Windows emulator to capture its sound effects. We made the same recordings on a Mac.
state: Personal build
tested: Build checked, not yet played on the console
builton: { text: Virtuous Speedway 3DS by Airrel, url: "https://github.com/Airrel/Virtuous-Speedway-3DS" }
---
Virtuous Speedway 3DS is a port of Virtua Racing Deluxe from the 32X. It ships no game data. Instead, its build script plays your cartridge image in BizHawk and records each sound effect. BizHawk is a Windows program, and its Linux version wouldn't start in Docker on an Apple silicon Mac.

BizHawk's 32X support is itself built on another emulator, PicoDrive, which does run natively on a Mac. So we wrote a small front end that loads PicoDrive directly and follows the same recording schedule. The project's own script runs unchanged and doesn't know the difference.

The whole set takes about 75 seconds to record. PicoDrive produces exactly 735 samples per frame, so nothing drifts, and the loop points and lengths matched what the script expects.
