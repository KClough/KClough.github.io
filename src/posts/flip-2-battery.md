---
title: Why my handheld kept going flat
date: 2026-12-12
platform: linux-handhelds
summary: A Retroid Pocket Flip 2 that never shut down if you closed it while it was charging.
state: In review
tested: Retroid Pocket Flip 2
builton: { text: ROCKNIX, url: "https://github.com/ROCKNIX/distribution" }
links:
  - { text: "Shutdown fix (ROCKNIX 3749)", url: "https://github.com/ROCKNIX/distribution/pull/3749" }
  - { text: "Shader presets fix (ROCKNIX 3736)", url: "https://github.com/ROCKNIX/distribution/pull/3736" }
---
I shut my Flip 2 down, or thought I had, and found it flat. We set up a small logger that wrote down the charge once a minute, and then it happened again.

ROCKNIX can turn the screen off when you close the lid, then shut down after 15 minutes. The log showed what went wrong:

1. The lid was closed while the handheld was charging.
2. After 15 minutes the shutdown script saw the charger, decided not to shut down, and stopped checking.
3. I unplugged it at 80%.
4. It sat with the screen off, drawing about 190 mA, for 20 hours until it died.

The fix keeps checking every minute until the charger is gone. In the real test, the 15 minutes ran out at 12:16 with the charger still connected. I unplugged it at 12:17 and it was off by 12:18.

## Shaders that vanished

A second fix came from the same system. If you hadn't chosen a screen shader in the menu, ROCKNIX passed RetroArch an empty choice, which overrode the presets you had saved. Clearing one setting also deleted others whose names started the same way. Both are fixed in a separate pull request.
