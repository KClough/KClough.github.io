---
title: "Crusader: No Regret gets the sidestep too"
date: 2026-12-09
platform: linux-handhelds
summary: The same gamepad button for the original strafe key, in the second game.
state: Personal build
tested: Test suite only, the sidestep isn't confirmed on hardware
builton: { text: crusader-no-regret-decomp by sebsebseb1982, url: "https://github.com/sebsebseb1982/crusader-no-regret-decomp" }
---
No Regret has its own decompilation, separate from [No Remorse](/crusader-no-remorse/), and the same gap. On a keyboard you hold Alt to step sideways. On a gamepad there was no way to hold Alt alone.

We made the same change here: Alt is now an action you can give to any button. I use the left trigger in both games, so they handle the same.

All 11 of the project's tests pass, including a new one for this button. It hasn't been sent upstream yet.
