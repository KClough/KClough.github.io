---
title: Lucky & Wild on the 3DS
date: 2026-12-21
platform: 3ds
summary: Namco's 1993 driving and shooting arcade game, recompiled for the New 3DS, with a real sense of depth beyond the windshield.
state: Work in progress, source available
tested: New 3DS and the Azahar emulator
builton: { text: Lucky & Wild Reloaded HD by LUCKYnWILD, url: "https://github.com/LUCKYnWILD/Lucky-and-Wild-Reloaded-HD" }
links:
  - { text: "KClough/Lucky-and-Wild-Reloaded-HD, branch n3ds", url: "https://github.com/KClough/Lucky-and-Wild-Reloaded-HD/tree/n3ds/n3ds" }
image: luckywild-1.png
---
In the arcade, one player steered and shot while a second player just shot. LUCKYnWILD's project translates the game's code into C and runs it on Windows. I added a New 3DS version with its own renderer and the 3D slider. You steer with the Circle Pad and shoot by touching the bottom screen.

{% stereo "luckywild", "A city street seen over a red dashboard, with a black convertible ahead under a round gun sight and trees and shops on both sides", "Both eyes of a chase, captured in the emulator." %}

## Depth from a flat game

The arcade board has no 3D models. The road is a stack of flat lines, and every car, tree and building is a flat picture drawn larger as it gets closer.

The road turned out to be the key. The board zooms each line of it to match its distance, so the exact depth was already there. For everything else, I had a bot play the game and compared the size of each picture with the road under its feet. That gave a table of real sizes for about 400 kinds of object, and the size on screen then says how far away each one is.

The dashboard, mirror and score stay level with the screen, and the world sits behind them. The gun sight moves to the depth of whatever it points at, because otherwise you'd see it double.

{% shots "Three of the stages, running in the emulator.", "luckywild-1.png", "A black car and a helicopter ahead on a city street, with bombs coming down on parachutes", "luckywild-2.png", "A neon-lit theater at night, with a gunman tumbling off a black car", "luckywild-3.png", "Red rock walls on both sides of a desert valley under an orange sky" %}

## Too many pixels

The first version ran at full speed in the emulator, which can't tell you how fast the real graphics chip is. On the console it dropped about one picture in seven, even in 2D.

The game stacks up to six full-screen layers, and most of each one is empty or hidden behind the dashboard. I was drawing all of it, about eight screens' worth of pixels for every picture. Leaving out what you can't see brought that down to about three.

## On the console

It works great on my New 3DS. In a two-and-a-half-minute session, nearly all of it in 3D, the game held the arcade's pace (within about 1%) the whole time and showed 98% of its pictures while driving. The busiest five seconds dropped about one picture in six. The first version dropped nearly that many in ordinary 2D driving.

I had hoped to draw both eyes at double width and smooth them down, as the 2D picture is. That was too much for the graphics chip, so the game switched to its lighter 3D mode within the first ten seconds. In 3D, the edges are a little rougher than in 2D.

I haven't played it from start to finish on the console, and it's one player only.

The same code now also builds three more games for this arcade board: [Steel Gunner 2, Steel Gunner and Burning Force](/steel-gunner-3ds/). I haven't properly tested those on the console yet.

There's no ready-made download, because it would contain code made from the arcade ROMs. You need your own ROM set, and you build it yourself. The original 3DS is too slow.
