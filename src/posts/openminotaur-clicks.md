---
title: 120 clicks every ten seconds
date: 2026-12-07
platform: linux-handhelds
summary: Tracking down crackling sound in OpenMinotaur to an old version of SDL, after blaming the wrong thing.
state: In review
tested: Retroid Pocket Flip 2
builton: { text: OpenMinotaur by Frogacuda, url: "https://github.com/Frogacuda/OpenMinotaur" }
links:
  - { text: "Newer SDL (OpenMinotaur 5)", url: "https://github.com/Frogacuda/OpenMinotaur/pull/5" }
---
OpenMinotaur brings Llamasoft's Minotaur Project games to modern systems. On my Flip 2 the sound crackled.

My first report blamed a missing audio library in the build. We recorded the game's output, counted the clicks, and found that theory was wrong.

| Build | Clicks in 10 seconds |
|---|---|
| Released version, SDL 3.2.0 | about 120 |
| SDL 3.2.0 with the missing library | about 122 |
| SDL 3.2.24 | 1 |

SDL 3.2.0 was converting the game's 44.1 kHz sound to 48 kHz itself, and left a click at every join between chunks. The newer version leaves that job to the system.

The Android build already used 3.2.24. The pull request moves the desktop builds to the same version and corrects my first report.
