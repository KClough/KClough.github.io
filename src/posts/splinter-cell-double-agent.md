---
title: "Splinter Cell: Double Agent without the crackle"
date: 2026-10-16
platform: linux-handhelds
summary: A longer sound queue for the recompiled Xbox game, found on an ARM handheld.
state: Fixed by the author
tested: Retroid Pocket Flip 2
builton: { text: SCDA-XBERecomp by TGP482, url: "https://github.com/TGP482/SCDA-XBERecomp" }
links:
  - { text: "Pull request 27", url: "https://github.com/TGP482/SCDA-XBERecomp/pull/27" }
---
SCDA-XBERecomp turns the original Xbox version of Splinter Cell: Double Agent into a Windows program. On the Flip 2, which translates Windows games as they run, the game was fast enough but the sound crackled.

The program kept only 30 milliseconds of sound ready to play. Any pause longer than that and the sound ran out. The pull request raised the limit to 100 milliseconds.

I couldn't build the game from source, because that needs Windows and Microsoft's Xbox tools. Instead we changed the same five numbers directly in the released program. The crackling was much less noticeable.

The author fixed it a different way. The queue now grows only when the sound runs out, so nobody gets extra delay they don't need. The same fix went into [Black](/black-xbox/).
