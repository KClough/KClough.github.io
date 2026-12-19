---
title: "Black: sound that adapts"
date: 2026-10-16
platform: linux-handhelds
summary: Reporting a sound queue that ran dry on ARM handhelds, and getting a better fix than mine.
state: Fixed by the author
tested: Retroid Pocket Flip 2
builton: { text: BLACK-XBERecomp by TGP482, url: "https://github.com/TGP482/BLACK-XBERecomp" }
links:
  - { text: "Pull request 24", url: "https://github.com/TGP482/BLACK-XBERecomp/pull/24" }
---
Black, the 2006 shooter, has been recompiled from its Xbox version by the same author as [Splinter Cell: Double Agent](/splinter-cell-double-agent/). It shares the sound code, and it shared the problem: with only 30 milliseconds of sound queued, it crackled on the Flip 2.

I sent the same change, a fixed queue of 100 milliseconds. The catch is that everyone gets the extra delay, even on a PC that never needed it.

The author wrote something smarter. The queue starts at 30 milliseconds and grows, up to 100, only when the sound actually runs out. My pull request was closed in favor of that.
