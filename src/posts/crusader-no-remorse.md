---
title: "Crusader: No Remorse gets a sidestep button"
date: 2026-12-09
platform: linux-handhelds
summary: The decompiled game had no gamepad button for the original strafe key, so we added one.
state: Personal build
tested: Test suite only, the sidestep isn't confirmed on hardware
builton: { text: crusader-no-remorse-decomp by sebsebseb1982, url: "https://github.com/sebsebseb1982/crusader-no-remorse-decomp" }
---
Crusader: No Remorse has been decompiled and runs natively on Linux handhelds. It offers modern controls, but I wanted the originals, where left and right turn you like a tank.

On a keyboard, holding Alt with those keys steps you sideways. That's how you line up with the edge of cover, because the roll carries you too far. The gamepad settings had no way to hold Alt alone.

We added it as an action you can assign to any button. I have it on the left trigger. It comes with a test and a line in each translation, and the controls screen had to be tightened by a pixel per row to fit one more entry.

The change is on my own handheld for now and hasn't been sent upstream. [No Regret](/crusader-no-regret/) has it too.
