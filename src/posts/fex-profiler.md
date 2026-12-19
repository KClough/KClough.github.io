---
title: The profiler that slowed down Windows games on ARM
date: 2026-11-15
platform: emulation
summary: FEX was spending up to 18% of a game's main thread on a profiler nobody had turned on.
state: Fixed in FEX
tested: Retroid Pocket Flip 2
builton: { text: FEX, url: "https://github.com/FEX-Emu/FEX" }
links:
  - { text: "Our report (6133)", url: "https://github.com/FEX-Emu/FEX/issues/6133" }
  - { text: "The fix (6134)", url: "https://github.com/FEX-Emu/FEX/pull/6134" }
---
FEX lets Windows and Linux PC games run on ARM devices by translating their code as they go. Valve's Proton uses it to run Windows games on ARM Linux.

I was playing a Windows version of Virtua Fighter on the Flip 2 that should run at 57.5 fps. It kept dropping into the 40s. A profile showed 13% of the game's main thread doing nothing but reading the clock.

Every time FEX looked up a piece of translated code, it noted the time before and after, for a profiler. It only checked whether the profiler was switched on later, when it had something to write down. On Linux reading the clock is nearly free. Under Wine on ARM, each read is a full system call, and Proton's builds had the profiler included.

To test the idea, we patched those two functions to do nothing:

| Build | Frame rate in eight samples |
|---|---|
| Standard | 43 to 57.5 |
| Clock reads removed | 57.1 to 57.9 |

I reported it with those numbers and some possible fixes. One of FEX's developers had a fix in place within a day: it now reads the processor's own counter, which is cheap everywhere.
