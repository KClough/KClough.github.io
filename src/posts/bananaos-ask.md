---
title: Asking for help without leaving the game
date: 2026-12-15
platform: linux-handhelds
summary: A button on the RG DS Plus's second screen that answers questions about the game you're playing.
state: In review, available in my fork
tested: Anbernic RG DS Plus
builton: { text: BananaOS, url: "https://github.com/Bananalinux/BananaLinux" }
image: ask-moves.png
links:
  - { text: "Pull request 540", url: "https://github.com/Bananalinux/BananaLinux/pull/540" }
---
When I'm stuck in a game, I reach for my phone and dig through guide sites full of ads. The RG DS Plus has a second screen with nothing much to do while a game runs on the first, so we put the help there.

**Ask** is a new tile on BananaOS's game panel. You pick a common question or type your own, and a language model answers on the second screen while the game stays on the other.

## What it knows

Every question includes the game's name and system. By default it also includes a screenshot, so "where do I go now?" works without describing the room you're in. That matters most for obscure games, translations and ROM hacks, which often have no guide at all.

## Move lists

Ask for a character's moves and you get rows of arrows and buttons instead of "quarter circle forward". Any answer can be pinned. Pins are saved as text files for each game, so a move list you've looked up once should still be there without Wi-Fi.

{% shot "ask-moves.png", "A list of Sub-Zero's special moves, each with arrows and button boxes on the right", "A move list on the second screen, from the automated tests with made-up moves." %}

DS games use both screens, so they get Ask in their own menu instead. That part is in [SuperDrastic](/superdrastic/).

## Your own key

Nothing is bundled and nothing is sent until you add a key of your own. It works with Anthropic's models or any server that uses OpenAI's format, including one running at home. I've used it on the handheld with an Anthropic key. The other kind has only been tested against a stand-in server.

The feature is waiting for review. Until then it's in [my BananaOS fork](https://github.com/KClough/BananaLinux).
