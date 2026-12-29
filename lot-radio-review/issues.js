// Every note on the page. Edit here: the drawings, filters and counts all follow.
// [number, kind, side, topic, level, note, fix, Apple page, targets]
//   kind   bug | apple | idea | good        side  L | R (where the note sits on a wide screen)
//   level  3 matters most, 2 worth doing, 1 nit-pick or repeat (0 for good)
//   target [x, y, width, height, shape] in points on a 420 x 912 screen, or in pixels of a website picture
// A board or a note can say where: ['web'] or ['android', 'web']. Without it, it is the iPhone app. Only name a place where it was seen.
const TOPICS = {
  vo: 'VoiceOver', con: 'Contrast', tap: 'Button size', play: 'Player', find: 'Finding a set',
  nav: 'Getting around', look: 'Layout', words: 'Names and wording', acct: 'Saving and login', data: 'Data', fast: 'Speed and data use',
};
const PLACES = { app: 'iPhone app', ipad: 'iPad app', android: 'Android app', web: 'Website' };
// iPhone notes that were seen on the iPad too
const ALSO_IPAD = ('00.2 00.3 00.4 00.5 00.6 01.1 01.2 01.3 01.5 01.6 02.1 02.2 02.3 02.4 02.5 02.7 03.1 03.2 03.4 03.5 03.6 05.1 05.2 05.3 05.4 05.5 06.1 06.2 06.3 06.4 06.5 07.3 '
  + '08.1 08.2 08.3 09.1 09.2 09.3 09.4 09.5 09.6 09.7 10.1 10.2 10.3 10.4 10.5 11.1 11.2 11.3 11.4 11.5 13.1 13.2 13.3 14.1 14.2 14.3 15.1 17.1 17.3 17.4 18.2 18.3 18.5 19.1 19.2').split(' ');
// ... and in the Android app
const ALSO_ANDROID = ('00.2 00.5 00.6 01.1 01.2 01.3 02.1 02.2 02.4 02.6 02.7 03.2 03.3 03.4 03.5 03.6 04.2 04.3 04.5 05.4 05.5 06.4 '
  + '09.2 09.5 09.6 09.7 10.1 10.2 10.4 11.1 11.3 11.4 11.5 13.1 13.2 13.3 14.2 14.3 14.4 15.1 15.2 18.2 18.3 18.4').split(' ');
const ACCESSIBILITY = ['vo', 'con'];
const HIG = 'https://developer.apple.com/design/human-interface-guidelines/';

const SECTIONS = [
  { id: 'every', title: 'On every screen', lead: 'The bottom bars are on almost every screen, so each fix here improves the whole app.', boards: [
    { id: '00', title: 'The bottom bars', img: '00-every-screen', alt: 'Close-up of the mini player and the tab bar', crop: { w: 1260, h: 501, unit: 420, top: 745 }, marks: [
      [1, 'apple', 'L', 'tap', 3, 'Bottom 34 pt belongs to the home bar. The icons sit half in it.', "Move the buttons above that zone. Let only the background reach the edge, as the app's login sheet does.", 'layout', [[0, 878, 420, 34, 'hatch']]],
      [2, 'apple', 'R', 'nav', 3, 'No words under the icons. Apple asks for labels.', 'Add Live, Index, Saved and Search under the icons.', 'tab-bars', [[137, 860, 40, 38]]],
      [3, 'apple', 'R', 'con', 2, 'Grey icons: 2.9 to 1. Even the loosest standard asks for 3.', 'Use a darker grey.', 'accessibility', [[347, 860, 40, 38]]],
      [4, 'bug', 'L', 'vo', 2, 'VoiceOver counts 5 tabs. There are 4.', 'Take the hidden fifth tab out of the count.', '', [[32, 860, 40, 38]]],
      [5, 'apple', 'L', 'vo', 3, 'Pause and Share have no name for VoiceOver.', 'Name them. Pause is the main button in a radio app. TalkBack on Android gets no name either.', 'voiceover', [[163, 804, 38, 40], [383, 804, 34, 40]]],
      [6, 'idea', 'R', 'play', 2, 'When you are already live, LIVE should look like a label, not a button.', 'Keep the button for when it says BACK TO LIVE.', '', [[272, 814, 38, 20]]],
    ] },
  ] },
  { id: 'live', title: 'Live', lead: 'The picture is right, but the space under it is not doing any work.', boards: [
    { id: '01', title: 'Live', img: '01-live', alt: 'Live screen with the studio picture and today\'s lineup', marks: [
      [1, 'idea', 'L', 'tap', 2, 'The main button is only 40 pt wide, with hairline bars.', "Make Play and Pause the biggest control in the bar. Apple's default size is 44 pt.", 'accessibility', [[0, 802, 40, 44]]],
      [2, 'idea', 'R', 'look', 1, 'Reads "Today\'s 12.28.2026 ... Lineup". Keep the two words together.', "Put TODAY'S LINEUP on one line and the date under it.", '', [[4, 352, 204, 42], [292, 352, 122, 42]]],
      [3, 'idea', 'L', 'look', 3, 'Dead space! Show tomorrow, or the latest sets to replay.', 'One entry fills the whole day here, so nearly half the screen is empty. Staff picks would fit too.', '', [[30, 535, 360, 190, 'scribble']]],
      [5, 'idea', 'R', 'play', 2, 'No visible full-screen or AirPlay button.', 'On the iPad, AirPlay shows up when you tap the picture, and full screen when you turn it sideways. Keep both in view.', 'airplay', [[330, 290, 80, 44]]],
      [6, 'good', 'L', 'look', 0, "Big live picture first. That's what people came for.", '', '', [[60, 130, 300, 190]]],
    ] },
  ] },
  { id: 'browse', title: 'Browse, filter and search', lead: 'The archive holds more than 4,000 sets, and fewer than four fit on a screen.', boards: [
    { id: '02', title: 'Index, list', img: '02-index-list', alt: 'Index as a list of sets', marks: [
      [1, 'apple', 'L', 'tap', 3, "Only 24 pt tall. Apple's minimum is 28, its default 44.", 'Make the touch areas of Filter and Staff Choice 44 pt tall. The look can stay.', 'accessibility', [[8, 110, 202, 32]]],
      [2, 'idea', 'R', 'tap', 1, "32 pt: over Apple's minimum, under its default. And 0 pt apart.", 'Use one switch button, or two of 44 pt.', 'accessibility', [[344, 108, 66, 36]]],
      [3, 'bug', 'R', 'words', 3, "It's SAZÓN. The accent is cut off.", 'Give capital letters more line height. The same thing happens to León, Pérez and Âme.', '', [[62, 392, 46, 20]]],
      [4, 'idea', 'L', 'look', 2, "Same place on nearly every row. Only show it when it's somewhere else.", '3,983 of 4,166 sets were played at The Lot Radio, NYC.', '', [[8, 334, 136, 16], [8, 467, 136, 16], [8, 600, 136, 16]]],
      [5, 'apple', 'R', 'vo', 2, "VoiceOver can't reach this heart by itself.", 'Make it a button of its own, named "Save" plus the set.', 'voiceover', [[378, 339, 30, 28]]],
      [6, 'idea', 'R', 'look', 2, 'Fewer than 4 sets fit on a screen. The list has 4,166.', 'Each row is 133 pt tall. Put the date and genres on one line.', '', [[404, 520, 12, 130, 'bracket']]],
      [7, 'good', 'L', 'play', 0, 'Play straight from the list. 52 pt, easy to hit.', '', '', [[0, 253, 52, 52]]],
    ] },
    { id: '03', title: 'Index, grid', img: '03-index-grid', alt: 'Index as large cards with photos', marks: [
      [1, 'apple', 'R', 'con', 3, 'Too pale: 2.4 to 1. Apple asks for 4.5 to 1.', 'Pick one darker grey and use it on every screen.', 'accessibility', [[210, 277, 126, 16]]],
      [2, 'idea', 'L', 'look', 2, 'Empty gap on every card.', 'Close the 90 pt of empty space above PLAY.', '', [[30, 310, 330, 76, 'scribble']]],
      [3, 'idea', 'R', 'look', 2, 'The icon promises a grid. You get one card per row.', 'Show two cards per row.', '', [[376, 110, 32, 32]]],
      [4, 'apple', 'R', 'tap', 3, "24 x 24 pt heart. Below Apple's 28 pt minimum.", 'Keep the drawing, but make the touch area 44 x 44 pt on every screen.', 'accessibility', [[370, 400, 28, 28]]],
      [5, 'good', 'L', 'play', 0, "You can't miss this PLAY button.", '', '', [[16, 396, 348, 36]]],
      [6, 'good', 'R', 'look', 0, 'The photos sell the set.', '', '', [[90, 470, 240, 170]]],
    ] },
    { id: '04', title: 'Index, Staff Choice', img: '04-index-staff-choice', alt: 'Index with Staff Choice turned on', marks: [
      [1, 'apple', 'L', 'vo', 2, 'On or off, VoiceOver gets the same words. No "selected".', 'Mark the button as selected when it is on.', 'voiceover', [[88, 112, 122, 28]]],
      [2, 'idea', 'L', 'words', 1, "Still says INDEX. Say STAFF CHOICE, so people know what they're looking at.", 'Change the heading with the filter.', '', [[12, 164, 188, 72]]],
      [3, 'idea', 'R', 'look', 1, 'Same name twice. Skip the artist line when it matches.', 'It happens when the show is named after the artist.', '', [[62, 262, 86, 32], [62, 395, 70, 32]]],
      [4, 'bug', 'L', 'words', 1, 'NICK LEÓN lost his accent.', 'Same fix as screen 2.', '', [[62, 396, 68, 14]]],
      [5, 'good', 'R', 'find', 0, '437 hand-picked sets. Worth its own spot on the Live screen!', '', '', [[326, 221, 86, 20]]],
    ] },
    { id: '05', title: 'Filter, shows', img: '05-filter-shows', alt: 'Filter sheet listing shows', marks: [
      [1, 'apple', 'L', 'tap', 2, "Targets measure 12 pt tall. Apple's minimum is 28.", 'Make SHOWS, ARTISTS, GENRES and LOCATIONS 44 pt tall.', 'accessibility', [[8, 192, 250, 24]]],
      [2, 'apple', 'R', 'nav', 2, 'No Close or Cancel button in sight.', 'Add a Close button.', 'sheets', [[340, 184, 72, 34]]],
      [3, 'apple', 'L', 'tap', 1, '8 pt between buttons. Apple suggests about 12.', 'Add space, or use a plain list.', 'accessibility', [[12, 267, 157, 28], [12, 303, 145, 28]]],
      [4, 'idea', 'R', 'find', 2, 'Biggest first, so finding a name is a hunt. Add A to Z.', 'Offer both orders.', '', [[180, 440, 220, 150]]],
      [5, 'idea', 'R', 'find', 1, 'Doesn\'t say what you\'ll get. "SHOW 58 SETS" would.', 'Put the count on the Apply button.', '', [[215, 832, 193, 34]]],
    ] },
    { id: '06', title: 'Filter, artists', img: '06-filter-artists', alt: 'Filter sheet listing artists', marks: [
      [1, 'bug', 'R', 'words', 1, 'PÉREZ, with the accent sliced off.', 'Same fix as screen 2.', '', [[231, 447, 131, 28]]],
      [2, 'apple', 'L', 'con', 1, 'Hint text too pale: 2.9 to 1.', 'Same darker grey as screen 3.', 'accessibility', [[13, 230, 200, 28]]],
      [3, 'idea', 'L', 'find', 1, 'Names in ragged rows are hard to scan. Use a plain A to Z list.', 'One name per line.', '', [[8, 480, 300, 170]]],
      [4, 'idea', 'R', 'find', 2, 'FALTYDL is an artist here and a show in the next list.', 'Give each name one page with everything on it.', '', [[251, 663, 98, 28]]],
      [5, 'idea', 'R', 'tap', 1, 'The search box is only 28 pt tall.', "That is Apple's minimum. 44 pt is easier to hit.", 'accessibility', [[225, 230, 182, 28]]],
    ] },
    { id: '07', title: 'Filter, genres', img: '07-filter-genres', alt: 'Filter sheet listing genres with counts', marks: [
      [1, 'bug', 'R', 'data', 3, 'Says 429. Tap it and you get 443.', 'Count the sets the same way in the filter and in the results. On the website, all 30 genres we checked were off.', '', [[223, 267, 104, 28]], ['app', 'android', 'web']],
      [3, 'good', 'R', 'find', 0, "Counts on every button: you know what's worth tapping.", '', '', [[300, 339, 90, 28]]],
    ] },
    { id: '08', title: 'Filter, locations', img: '08-filter-locations', alt: 'Filter sheet listing six locations', marks: [
      [1, 'idea', 'L', 'find', 2, '3,983 of 4,166 sets are from one place. The other five are the story: call it ON THE ROAD.', 'Turn the other five into a collection.', '', [[12, 267, 182, 28]]],
      [2, 'idea', 'L', 'words', 1, 'A raw mailing address. Just "RUKA, FINLAND".', 'It now reads "Ruka, 93830 Ruka, Finland".', '', [[12, 339, 216, 28]]],
      [3, 'idea', 'R', 'find', 1, "Six places don't need a search box.", 'Leave it out here.', '', [[13, 230, 394, 28]]],
    ] },
    { id: '15', title: 'Index, filtered', img: '15-index-filtered', alt: 'Index with one genre filter on', marks: [
      [1, 'idea', 'L', 'find', 2, 'FILTERS (1) does not say which one is on.', 'Show "AMBIENT x", so one tap removes it.', '', [[8, 112, 116, 28]]],
      [2, 'bug', 'R', 'data', 1, '443 here. The filter button said 429.', 'Same fix as screen 7.', '', [[326, 221, 86, 20]]],
      [3, 'idea', 'R', 'find', 1, 'Nothing marks why these match. Highlight AMBIENT.', 'Highlight the matching genre in each row.', '', [[36, 353, 62, 18], [256, 486, 52, 18], [8, 619, 54, 18]]],
    ] },
    { id: '13', title: 'Search', img: '13-search', alt: 'Empty search page with the keyboard open', marks: [
      [1, 'idea', 'R', 'find', 3, 'Blank on a first visit. Offer genres, shows and staff picks.', 'Recent searches do appear later. Apple suggests offering ideas before people type.', 'searching', [[40, 230, 340, 250, 'scribble']]],
      [2, 'idea', 'L', 'words', 1, 'SESSIONS here, episodes and shows elsewhere. Pick one word.', 'Use the same word on every screen.', '', [[136, 120, 156, 40]]],
      [3, 'good', 'L', 'find', 0, 'Keyboard is up right away, with a real Search key.', '', '', [[316, 785, 98, 46]]],
    ] },
    { id: '14', title: 'Search results', img: '14-search-results', alt: 'Search results for Disco as a list', marks: [
      [1, 'apple', 'R', 'tap', 1, '28 pt, and 8 pt from the next button. Easy to hit the wrong one.', 'Give Clear 44 pt and more space.', 'accessibility', [[306, 124, 104, 36]]],
      [2, 'idea', 'L', 'find', 2, 'November, January, March, October: the order is not clear.', 'Say how results are sorted, and offer newest first.', '', [[8, 290, 78, 16], [8, 423, 78, 16], [8, 556, 78, 16], [8, 689, 78, 16]]],
      [3, 'idea', 'R', 'find', 2, '611 results and no way to narrow them. Split: shows, artists, genres.', 'The genre filter for Disco gives 271.', 'search-fields', [[326, 197, 86, 20]]],
      [4, 'idea', 'R', 'look', 2, 'The part that tells these sets apart is cut off.', 'Let titles use two lines.', '', [[290, 378, 118, 18]]],
    ] },
    { id: '16', title: 'Search results, grid', img: '16-search-results-grid', alt: 'Search results for Disco as large cards', marks: [
      [1, 'bug', 'R', 'look', 1, 'Text runs into the cut corner.', 'Stop the genres before the corner.', '', [[354, 252, 52, 18]]],
      [2, 'apple', 'R', 'con', 1, 'Same pale grey: 2.4 to 1.', 'Same darker grey as screen 3.', 'accessibility', [[212, 266, 120, 14]]],
      [3, 'idea', 'L', 'look', 1, 'Empty gap again. One set fills the screen.', 'Same fix as screen 3.', '', [[30, 285, 340, 80, 'scribble']]],
      [4, 'good', 'L', 'look', 0, 'The guests are the show. Keep the photos big.', '', '', [[110, 440, 240, 190]]],
    ] },
  ] },
  { id: 'player', title: 'Episode and player', lead: 'The tracklist with times is the best thing in the app. Build the player around it: make jumping to a track obvious, and let people skip ahead.', boards: [
    { id: '09', title: 'Episode', img: '09-episode', alt: 'Episode page with photo, title and tracklist', marks: [
      [1, 'apple', 'R', 'tap', 1, "24 x 24 pt heart in the corner. Below Apple's 28 pt minimum.", 'Same fix as screen 3.', 'accessibility', [[386, 75, 28, 28]]],
      [2, 'idea', 'L', 'look', 1, 'Title twice on one screen.', 'Show it in the top bar only after the big one scrolls away.', '', [[72, 80, 276, 18], [8, 354, 360, 70]]],
      [3, 'bug', 'R', 'look', 1, 'Divider glued to the word before it.', 'Add the missing space.', '', [[200, 437, 34, 20]]],
      [4, 'apple', 'R', 'con', 1, 'Artist names too pale: 2.4 to 1. Apple asks for 4.5.', 'Same darker grey as screen 3.', 'accessibility', [[70, 647, 90, 14], [70, 705, 36, 14]]],
      [5, 'idea', 'R', 'nav', 2, 'It is not clear if this shares the set or the live show in the bar.', 'Put a Share button for the set next to the heart.', '', [[380, 802, 40, 44]]],
      [6, 'idea', 'L', 'nav', 2, 'No tab is lit up on this page.', 'Keep the tab lit that you came from.', '', [[14, 858, 392, 42]]],
      [7, 'good', 'L', 'play', 0, 'The whole picture is a Play button.', '', '', [[188, 204, 44, 44]]],
    ] },
    { id: '10', title: 'Episode, tracklist', img: '10-episode-tracklist', alt: 'Episode page scrolled down the tracklist', marks: [
      [1, 'good', 'L', 'play', 0, 'A time for every track. This is gold.', '', '', [[6, 370, 50, 250]]],
      [2, 'idea', 'L', 'play', 3, 'Nothing says "tap to jump here". Make the time look like a button.', 'The tap already works on the iPad and Android, and the playing track lights up.', '', [[6, 605, 56, 18]]],
      [3, 'bug', 'R', 'words', 1, "It's ÂME. The accent is gone.", 'Same fix as screen 2.', '', [[68, 686, 36, 16]]],
      [4, 'idea', 'R', 'look', 2, 'The picture stays put and takes a third of the space for tracks.', 'Shrink it as you scroll.', '', [[60, 120, 300, 200]]],
      [5, 'apple', 'R', 'con', 1, 'Artist names too pale here too.', 'Same darker grey as screen 3.', 'accessibility', [[70, 385, 84, 14]]],
    ] },
    { id: '17', title: 'Episode, end of the list', img: '17-episode-tracklist-end', alt: 'The last tracks of an episode', marks: [
      [1, 'idea', 'R', 'find', 2, 'The end. Offer the next thing: more from this show, more SOUL.', 'The page just stops after the last track.', '', [[60, 730, 300, 20, 'scribble']]],
      [2, 'idea', 'L', 'play', 2, "Let people copy a track's name.", 'A long press on the track would do.', '', [[68, 684, 116, 32]]],
      [3, 'apple', 'R', 'tap', 1, 'Same small heart on every row.', 'Same fix as screen 3.', 'accessibility', [[386, 374, 28, 28], [386, 432, 28, 28], [386, 490, 28, 28]]],
      [4, 'apple', 'R', 'vo', 1, "VoiceOver can't reach the hearts by themselves.", 'Same fix as screen 2.', 'voiceover', [[386, 559, 28, 28]]],
    ] },
    { id: '18', title: 'Playing a set', img: '18-episode-playing', alt: 'Episode page while a set plays', marks: [
      [2, 'idea', 'L', 'play', 2, 'Sizes are upside down. PAUSE is 40 pt wide, LEAVING is 340.', 'Make Pause big and BACK TO LIVE small.', '', [[0, 802, 40, 44], [130, 808, 160, 32]]],
      [3, 'idea', 'R', 'play', 3, 'Nearly two hours, and no skip buttons. Add -15, +30 and next track.', 'It makes the seek bar easier to notice too. The track times are already there for next track.', '', [[304, 768, 108, 24]]],
      [4, 'idea', 'R', 'play', 1, 'Name cut off. Scroll it, or give it two lines.', '', '', [[236, 770, 60, 20]]],
      [5, 'idea', 'R', 'play', 1, 'No visible full-screen or AirPlay button.', 'Same fix as screen 1.', 'playing-video', [[330, 290, 80, 44]]],
    ] },
    { id: '19', title: 'Paused', img: '19-episode-paused', alt: 'Episode page with the set paused', marks: [
      [1, 'bug', 'R', 'play', 3, "Apple's text scanner pops up over your video. One setting turns it off.", 'Turn off allowsVideoFrameAnalysis on the video view.', '', [[375, 299, 40, 40]]],
      [2, 'idea', 'L', 'play', 2, 'The big Play button is gone. Only the tiny one at the bottom is left.', 'Show the big one whenever the set is paused.', '', [[180, 196, 60, 60, 'dash'], [0, 802, 40, 44]]],
    ] },
  ] },
  { id: 'saved', title: 'Saved and log in', lead: 'The Saved tab asks for an account before it gives anything back.', boards: [
    { id: '11', title: 'Saved', img: '11-saved-login-required', alt: 'Login sheet over the Index after tapping Saved', marks: [
      [1, 'apple', 'L', 'acct', 3, 'A login wall. Save on the phone first, then offer an account to sync.', 'Apple says to ask for an account only if the core of the app needs one.', 'managing-accounts', [[12, 548, 132, 20]]],
      [2, 'apple', 'R', 'acct', 2, "Doesn't say what an account gives you. Apple asks you to.", 'Say it: keep your sets on every device.', 'managing-accounts', [[8, 686, 330, 34]]],
      [3, 'idea', 'L', 'words', 1, 'The tab says SAVED, this says SELECTION. Pick one word.', 'Use SAVED in both.', '', [[8, 644, 180, 34]]],
      [4, 'idea', 'R', 'nav', 2, "I tapped Saved, but I'm still on Index.", 'Open a Saved page and explain it there.', '', [[12, 166, 200, 74]]],
      [5, 'good', 'R', 'tap', 0, '44 pt buttons, clear of the home bar. Do this everywhere!', '', '', [[12, 766, 396, 96]]],
    ] },
    { id: '12', title: 'Log in', img: '12-login-permission', alt: 'iOS question shown before login', marks: [
      [1, 'idea', 'L', 'words', 1, 'The app\'s internal name. Should be "The Lot Radio".', 'iOS shows "TheLotRadio" here.', '', [[78, 386, 114, 24]]],
      [2, 'idea', 'R', 'acct', 2, 'iOS asks this because login is a web page. Sign in with Apple inside the app skips it.', 'Offer it next to the web login.', 'managing-accounts', [[78, 460, 242, 38]]],
    ] },
  ] },
  { id: 'data', title: 'Data bugs', lead: 'The design is fine here. The names, times and lists behind it need a fix.', boards: [
    { id: '20', title: '"See all" on an artist page', img: '20-see-all', alt: 'The See all Juan MacLean sessions link, and the empty page it opens', crop: { w: 1020, h: 612, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'data', 3, 'SEE ALL opens an empty page instead of 13 sets.', 'The name is stored with a space at the end. The browser drops it from the link, and the archive wants an exact match. The same link fails for 52 more artists. Trim names when they are saved in the CMS, and clean up the 67 artists and 3 shows that have a stray space today.', '', [[11, 160, 297, 24], [904, 475, 94, 24]]],
    ] },
    { id: '21', title: 'Filter', img: '21-filter-zero', alt: 'The Yokubari Show picked in the filter with 17 sets, and the empty page after Apply', crop: { w: 1020, h: 576, unit: 1020, top: 0 }, where: ['ipad', 'android', 'web'], marks: [
      [1, 'bug', 'L', 'data', 3, 'The button says 17. Apply it and you get 0.', 'The filter looks for "The Yokubari show", the archive has "The Yokubari Show". Of the 200 artists and shows the filter offers first, 10 find nothing, because of a capital letter or a stray space. Honey Bun and Sorry Records are two of them. Trim the names, and ignore capital letters when matching.', '', [[563, 109, 276, 46], [904, 439, 94, 24]]],
    ] },
    { id: '22', title: 'Artists, A to Z', img: '22-artists', alt: 'The Artists page: T, U and V are empty, and names with a stray space are under the number sign', crop: { w: 1020, h: 934, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'data', 3, 'Nobody from T to Z.', 'The list stops after 1,000 names, in the middle of S. At least 148 artists with sets are missing from these letters, such as Toribio and Takaya Nagase.', '', [[70, 225, 880, 380, 'scribble']]],
      [2, 'bug', 'R', 'data', 2, 'LIL ZÉ and Willy Soul are filed under #.', 'Ten names start with a stray space, so they miss their letter. Trimming fixes these too.', '', [[521, 736, 62, 24], [521, 834, 102, 24]]],
    ] },
    { id: '23', title: 'Track times', img: '23-track-times', alt: 'A tracklist where every time is below zero', crop: { w: 1020, h: 668, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'data', 2, 'Track times below zero.', 'Every track of this set has one. In all, 32 sets do. In 26 of them only the first track is wrong, by less than a second, and it shows as -1:-1:-1. Correct the start time of the others, and never show less than 0:00.', '', [[2, 58, 156, 596]]],
    ] },
    { id: '24', title: 'Filter, search box', img: '24-filter-search', alt: 'The filter finds FaltyDL, but nobody called Khadija', crop: { w: 1020, h: 440, unit: 1020, top: 0 }, where: ['ipad', 'android', 'web'], marks: [
      [1, 'bug', 'L', 'data', 3, 'Khadija has 6 sets. The filter finds nobody.', 'The box only looks through the 100 names with the most sets, out of more than 1,300 artists. FaltyDL is one of the 100. Let it search all of them.', '', [[64, 207, 84, 34]]],
    ] },
  ] },
  { id: 'ipad', title: 'iPad', lead: 'It fills the screen, and held upright it works well. Sideways is where it goes wrong.', boards: [
    { id: '29', title: 'Turned sideways', img: '29-ipad-sideways', alt: 'The Index on an upright iPad, and the same iPad turned sideways, showing only the video', crop: { w: 1020, h: 503, unit: 1020, top: 0 }, where: ['ipad'], marks: [
      [1, 'bug', 'L', 'nav', 3, 'Turn the iPad sideways and the app is gone. Only the video is left.', 'Index, Search, Saved, the lineup and the tracks are out of reach until you turn it back, playing or paused. Open the app with the iPad already sideways, as in a stand or a keyboard case, and you never see them. Apple says people expect an app to stay familiar when they rotate it.', 'layout', [[348, 24, 668, 394]]],
      [2, 'idea', 'L', 'look', 3, 'Sideways is the best shape for this app: video on the left, lineup or tracks on the right.', 'There is room for both, so people can browse while they watch.', '', [[800, 40, 212, 350, 'hatch']]],
      [3, 'apple', 'L', 'play', 2, 'Nothing on this screen takes you back.', 'No close button, and swiping does nothing. Apple says to let people choose when to leave full screen. Add an X, and a full-screen button in the app.', 'going-full-screen', [[352, 28, 60, 52]]],
      [4, 'good', 'L', 'play', 0, 'A great full-screen player. The controls fade away by themselves.', '', '', [[348, 398, 86, 30]]],
      [5, 'good', 'L', 'nav', 0, 'Turn it back and you are on the same screen, with your search word still there.', '', '', [[4, 54, 90, 36]]],
    ] },
    { id: '30', title: 'Sideways, with something open', img: '30-ipad-open', alt: 'The filter lying on top of the video, and the keyboard lying on top of the video', crop: { w: 1020, h: 330, unit: 1020, top: 0 }, where: ['ipad'], marks: [
      [1, 'bug', 'L', 'find', 2, 'The filter stays open, on top of the video.', 'Tap Apply, and the results are hidden behind the video.', '', [[252, 297, 246, 18]]],
      [2, 'bug', 'L', 'find', 2, 'The keyboard stays too, but the word you type is behind the video.', 'Both go away once the app works sideways.', '', [[522, 26, 494, 108]]],
    ] },
    { id: '31', title: 'Upright', img: '31-ipad-upright', alt: 'Three iPad screens: the Index as a list, as a grid, and a set', crop: { w: 1020, h: 503, unit: 1020, top: 0 }, where: ['ipad'], marks: [
      [1, 'idea', 'L', 'look', 2, 'The phone list, stretched. About 6 sets on a whole iPad, mini or Pro.', 'More than half of every row is empty. Put the date and genres next to the title, or use two columns.', '', [[172, 100, 136, 326, 'hatch']]],
      [2, 'idea', 'L', 'look', 3, 'Grid view: one set fills the iPad.', 'There is room for two or three across.', '', [[349, 98, 322, 262]]],
      [3, 'idea', 'L', 'tap', 1, 'Text and buttons are the same size as on the phone.', 'Go up a step on the iPad.', '', [[3, 31, 94, 18]]],
      [4, 'good', 'L', 'look', 0, 'Video, story and tracks on one page. Tap the picture for a seek bar and AirPlay.', '', '', [[692, 197, 326, 20]]],
    ] },
    { id: '32', title: 'In a window', img: '32-ipad-window', alt: 'The app in a window on an iPad Pro: the whole app, then only the video in a slightly wider window, and a close-up of the window buttons over the Back button', crop: { w: 1020, h: 400, unit: 1020, top: 0 }, where: ['ipad'], marks: [
      [1, 'apple', 'L', 'nav', 3, 'Make the window a touch wider and the app is gone.', 'At 800 by 807 points it is all there. At 829 by 807 only the video is left, between two black bars. Apple says not to change what an app can do based on the space it has.', 'layout', [[411, 84, 407, 232]]],
      [2, 'apple', 'L', 'nav', 2, 'The window buttons cover the Back button and the start of the title.', 'It reads "ORLD GALAXY". Apple asks to keep the two apart: move the bar over when the window buttons are there.', 'windows', [[836, 14, 84, 48]]],
      [3, 'good', 'L', 'look', 0, 'A tall window shows the whole app, even with the iPad sideways.', '', '', [[4, 52, 112, 52]]],
    ] },
  ] },
  { id: 'android', title: 'Android', lead: 'It is the same app, with the same strengths. These are the things that are different.', boards: [
    { id: '25', title: 'Search', img: '25-android-search', alt: 'Three Android screens: a search for Disco, a blank white screen, and the message The Lot Radio keeps stopping', crop: { w: 1020, h: 733, unit: 1020, top: 0 }, where: ['android'], marks: [
      [1, 'bug', 'L', 'find', 3, 'Search, and the app goes blank.', 'Open the app, tap Search, type a word, press the search key: a white screen, or "The Lot Radio keeps stopping". It happened in all 12 tries. Only closing the app helps. The log says "Unable to find viewState for tag 424", from React Native.', '', [[284, 647, 40, 38], [375, 290, 270, 130, 'scribble'], [706, 308, 298, 138]]],
      [2, 'good', 'L', 'find', 0, 'Remembers your searches, and finds Asphodèle without the accent.', '', '', [[6, 166, 167, 32]], ['ipad', 'android']],
    ] },
    { id: '26', title: 'A phone call', img: '26-android-call', alt: 'The Live screen during a phone call and after it, paused in both', crop: { w: 1020, h: 733, unit: 1020, top: 0 }, where: ['android'], marks: [
      [1, 'bug', 'L', 'play', 3, 'After a call, the radio stays silent.', 'Pausing when the phone rings is right. But it never starts again, not even after a missed call. Pick the live show up again when the call ends.', '', [[223, 8, 70, 24], [517, 627, 32, 34]]],
    ] },
    { id: '27', title: 'Playing a set', img: '27-android-set', alt: 'A set with the playing track lit up, a set where every track says 0:00, and the notification with skip buttons', crop: { w: 1020, h: 733, unit: 1020, top: 0 }, where: ['android'], marks: [
      [1, 'good', 'L', 'play', 0, 'Tap a track and it plays from there. The playing one lights up.', '', '', [[0, 555, 330, 34]], ['ipad', 'android']],
      [2, 'bug', 'L', 'data', 2, 'Every track says 0:00, so every tap starts the set over.', 'It is the set from screen 23. The website shows its wrong times as "-19:-56:-23", the apps as 0:00.', '', [[344, 284, 44, 290]], ['ipad', 'android']],
      [3, 'idea', 'L', 'play', 3, 'The notification has 10-second skip buttons. The app has none.', 'The hard part is done. Put the same two buttons next to Pause.', '', [[697, 125, 28, 28], [984, 125, 28, 28]]],
      [4, 'good', 'L', 'play', 0, 'Tap the picture for Pause and a seek bar.', '', '', [[348, 220, 324, 34]], ['ipad', 'android']],
    ] },
    { id: '28', title: 'Filter and large text', img: '28-android-filter', alt: 'The filter before and after the first tap on Ambient, and the Index with large text', crop: { w: 1020, h: 733, unit: 1020, top: 0 }, where: ['android'], marks: [
      [1, 'bug', 'L', 'find', 2, 'The first tap on AMBIENT only closes the keyboard.', 'The second tap picks it. Let the first one count.', '', [[7, 220, 90, 28], [352, 220, 90, 28]], ['ipad', 'android']],
      [2, 'good', 'L', 'look', 0, 'Set your phone to large text and the app follows. It all still fits.', '', '', [[740, 196, 278, 46]]],
    ] },
  ] },
  { id: 'web', title: 'Website', lead: 'It does more than the apps, and it does it well, on a computer, a tablet and a phone. These are the things to fix.', boards: [
    { id: '33', title: 'Live, and the small player', img: '33-web-live', alt: 'The Live page on a computer, and the privacy policy on a phone with the live video playing in a small box, and a close-up of that small player', crop: { w: 1020, h: 602, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'fast', 3, 'The small, muted picture streams full HD.', 'On every page, even the privacy policy. It takes about 38 MB at the start and 30 MB a minute after that, a lot for a phone plan. There is already a 480p version. Use that one for the small picture.', '', [[4, 471, 231, 125]]],
      [2, 'bug', 'L', 'fast', 2, 'Press Pause, and it keeps downloading.', 'About 30 MB a minute, as before. Stop loading when someone pauses.', '', [[243, 537, 62, 60]]],
      [3, 'idea', 'L', 'play', 2, 'The page never tells the phone what is playing.', 'Send the show, the artist and a picture, and the lock screen can show them, with skip buttons. Browsers have this built in, as Media Session.', '', [[250, 476, 455, 52]]],
      [4, 'idea', 'L', 'words', 1, 'A purple 1. On a wider screen it says THE LOT LIVE.', 'LIVE fits here too.', '', [[312, 537, 60, 60]]],
      [5, 'good', 'L', 'play', 0, 'The sound never stops while you look around the site.', '', '', [[2, 34, 290, 22]]],
    ] },
    { id: '34', title: 'Opening it on a slow phone', img: '34-web-slow', alt: 'The home page on a slow phone connection: empty after 5, 10 and 15 seconds, and there after 20', crop: { w: 1020, h: 560, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'fast', 3, 'Fifteen seconds of nothing.', 'The page waits for 42 pictures first. 35 of them are the small previews on the Staff Picks cards, far below. Without those it takes 7 seconds, and the Index takes 4. Load them when someone scrolls there.', '', [[4, 36, 748, 520, 'scribble']]],
    ] },
    { id: '35', title: 'The yellow banner', img: '35-web-banner', alt: 'The Events page with the yellow banner, where the pictures cover PAST EVENTS, and without the banner, where they do not', crop: { w: 1020, h: 308, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'look', 2, 'With the banner on, the pictures cover PAST EVENTS.', 'The title moves down for the banner, the pictures do not. It happens on a computer, a tablet and a phone. SHOWS and PLAYLISTS are cut off the same way. Close the banner and all three are fine.', '', [[2, 204, 118, 20]]],
      [2, 'good', 'L', 'look', 0, 'You can pause the banner or close it. It stands still for people who ask for less motion.', '', '', [[300, 1, 196, 20]]],
    ] },
    { id: '36', title: 'Calendar', img: '36-web-calendar', alt: 'After midnight, the calendar says today is December 28 and the home page says December 29. Below, the lineup for Saturday', crop: { w: 1020, h: 630, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'data', 2, 'Half past midnight, and TODAY is still yesterday.', 'The home page has it right. The calendar is a stored copy from before midnight. Work out the date when the page opens.', '', [[4, 102, 498, 64], [886, 24, 134, 38]]],
      [2, 'idea', 'L', 'words', 3, 'These are New York times, and the page does not say so.', 'A listener in Paris or Tokyo sees the same 10AM. Write NEW YORK TIME, or show their own time next to it.', '', [[2, 418, 80, 206]]],
      [3, 'good', 'L', 'find', 0, 'A whole week ahead, with the genres.', '', '', [[4, 322, 500, 66]]],
    ] },
    { id: '37', title: 'A set', img: '37-web-set', alt: 'A set page with the live stream in the bar, the Share box with Share at 0:03, and a close-up of the genres', crop: { w: 1020, h: 388, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'nav', 3, 'Share sends the live stream, not this set.', 'Open a set from a link and the live stream is still in the bar, so Share passes on thelotradio.com. It only works once the set is playing. Put a Share button next to the heart of the set.', '', [[618, 10, 28, 28]]],
      [2, 'idea', 'L', 'play', 2, 'Reload the page, and what you were playing is gone.', 'You are back on the live stream, muted. Remember the set and the minute.', '', [[50, 14, 260, 20]]],
      [3, 'bug', 'L', 'words', 1, 'The genres run together.', 'Add a space after each comma. The Index already has it.', '', [[136, 332, 542, 34]]],
      [4, 'good', 'L', 'play', 0, 'Share from this minute. This is great!', '', '', [[825, 52, 194, 113]]],
      [5, 'good', 'L', 'con', 0, 'The grey names are easy to read here: 6.2 to 1. In the apps they are 2.4 to 1.', '', '', [[372, 62, 60, 14]]],
    ] },
    { id: '38', title: 'A link in a message', img: '38-web-share', alt: 'The preview pictures of a shared set and a shared artist', crop: { w: 1020, h: 348, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'idea', 'L', 'nav', 3, 'The link opens the website, even if you have the app.', 'Apple and Google look for a small file on thelotradio.com that lets the app open its links. Both addresses return a normal web page today.', '', [[4, 4, 654, 340]]],
      [2, 'idea', 'L', 'find', 2, 'No page has a description, and there is no sitemap.', 'Search engines use both. The text under THE SESSION is a good description for a set.', '', [[676, 4, 340, 340]]],
      [3, 'good', 'L', 'look', 0, 'Photo, name, date and genres. You want to tap it.', '', '', [[11, 265, 640, 72]]],
    ] },
    { id: '39', title: 'About', img: '39-web-about', alt: 'How to tune in: website, iOS app, Apple TV app, Apple Music, Sonos, Discord', crop: { w: 1020, h: 362, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'words', 2, 'The Android app is missing.', 'Add the link to Google Play.', '', [[455, 212, 110, 28]]],
      [2, 'idea', 'L', 'nav', 2, 'The apps are only mentioned here, near the end of a long page.', "Put them at the bottom of every page, and turn on Apple's app banner for people on an iPhone.", '', [[176, 187, 669, 146]]],
    ] },
    { id: '40', title: 'Search', img: '40-web-search', alt: 'Search results for Khadija', crop: { w: 1020, h: 480, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'idea', 'L', 'find', 2, 'The dates are in no clear order, and you cannot sort them.', 'In the Index one click on a column does it. Do the same here.', '', [[504, 224, 62, 246]]],
      [2, 'idea', 'L', 'find', 2, 'Nothing shows up while you type.', 'Results only come after Enter. Show the first few right away.', '', [[850, 1, 62, 24]]],
      [3, 'good', 'L', 'find', 0, 'It forgives your spelling. "juan mclean" and "kornel kovacs" both work.', '', '', [[248, 78, 524, 60]]],
    ] },
    { id: '41', title: 'Index', img: '41-web-index', alt: 'The Index sorted by name on a computer, and the Index on a tablet', crop: { w: 1020, h: 468, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'data', 2, 'Sort by name, and 30 sets jump the queue.', 'Their names start with a space. Roulette Intermedium has two, so it comes first. Trimming names in the CMS fixes this as well.', '', [[36, 240, 300, 96]]],
      [2, 'idea', 'L', 'look', 2, 'A tablet gets the phone list: 5 sets on a screen.', 'More than half of it is empty. The one-line rows from the computer would fit.', '', [[858, 83, 150, 340, 'hatch']]],
      [3, 'good', 'L', 'find', 0, 'Go back from a set, and you are in the same spot with your filter still on.', '', '', [[8, 84, 316, 112]]],
      [4, 'good', 'L', 'nav', 0, 'All of it works from the keyboard, and you always see where you are.', '', '', [[310, 24, 340, 22]]],
    ] },
    { id: '42', title: 'What the apps could borrow', img: '42-web-borrow', alt: 'Four website pages on a phone: the calendar, an artist, a track and the list of artists', crop: { w: 1020, h: 528, unit: 1020, top: 0 }, where: ['app', 'ipad', 'android'], marks: [
      [1, 'idea', 'L', 'find', 3, 'A week of shows. The apps only have today.', 'People tune in for a show. Let them see when it is on.', '', [[4, 64, 240, 300]]],
      [2, 'idea', 'L', 'find', 2, 'A page for every artist, with their story and their sets. The apps have none.', 'Open it from the name on a set.', '', [[262, 98, 238, 156]]],
      [3, 'idea', 'L', 'play', 2, 'A page for every track, with a copy button and every set that played it.', 'This does what we ask for on screen 17, and more.', '', [[518, 48, 240, 78]]],
      [4, 'idea', 'L', 'tap', 2, 'The names are 12 pixels tall and about 22 apart. Easy to open the wrong artist.', 'The common web standard (WCAG 2.2) asks for 24. Make each name a taller row.', '', [[778, 164, 119, 200]], ['web']],
    ] },
    { id: '43', title: 'Shop', img: '43-web-shop', alt: 'The shop page: store is closed for the season, and below it Opening soon', crop: { w: 1020, h: 375, unit: 1020, top: 0 }, where: ['web'], marks: [
      [1, 'bug', 'L', 'words', 1, '"Opening soon" and "when we launch", right under "closed for the season".', "It is Shopify's standard text. Change it to match the line above.", '', [[326, 12, 368, 46], [374, 212, 272, 80]]],
    ] },
  ] },
];

// The short list at the top. A row shows while any of its notes ("screen.number") passes the filters.
const FIRST = [
  ['Fix the search crash on Android', 'Search right after opening the app, and the screen goes blank.', 'Medium', ['25.1']],
  ['Make the app work with the iPad sideways', 'Today it shows the video and nothing else, even when you open it that way or in a wide window.', 'Large', ['29.1', '29.2', '32.1']],
  ['Stop sending full HD to the small, muted picture', 'Every page of the website does it: 30 MB a minute, even while paused.', 'Small', ['33.1', '33.2']],
  ['Show the home page before its small pictures', 'On a slow phone connection it stays empty for 15 seconds.', 'Small', ['34.1']],
  ['Start the radio again after a phone call', 'On Android it stays silent until you press Play.', 'Small', ['26.1']],
  ['Lift the tab bar out of the home bar zone, and add words under the icons', 'It is on every screen, and swiping home starts in the same place.', 'Small', ['00.1', '00.2']],
  ['Add skip buttons and next track', 'Some sets run nearly two hours. The Android notification already has skip buttons.', 'Medium', ['18.3', '10.2', '27.3']],
  ['Trim names when they are saved in the CMS', '"See all" and the filter find nothing for Juan MacLean, Honey Bun and others, and sorting by name goes wrong.', 'Small', ['20.1', '21.1', '41.1']],
  ['Share the set on the page', "On the website, Share sends the live stream's link until you press Play.", 'Small', ['37.1']],
  ['Say that the calendar is in New York time', 'Listeners in other countries see the same hours, with no hint.', 'Small', ['36.2']],
  ['Show the artists from T to Z', "The website's list stops after 1,000 names.", 'Small', ['22.1']],
  ['Make the touch areas of hearts, Filter and Staff Choice bigger', "They measure 24 pt. Apple's minimum is 28 and its default is 44.", 'Small', ['03.4', '02.1']],
  ['Give Play, Pause and Share a spoken name', 'VoiceOver gets no name for the main button in a radio app.', 'Small', ['00.5']],
  ['Stop cutting the accents off names', 'Sazón, León, Pérez and Âme are shown misspelled.', 'Small', ['02.3']],
  ['Let people save without an account', 'Saved is a login wall on the first tap.', 'Large', ['11.1']],
  ['Make the pale grey text darker', 'It measures 2.4 to 1. Apple asks for 4.5 to 1.', 'Small', ['03.1']],
  ['Let the filter find every artist, and count right', 'It only knows 100 names, and Ambient says 429 but gives 443.', 'Medium', ['24.1', '07.1']],
  ['Turn off the text scanner on paused video', 'An Apple button covers the picture.', 'Small', ['19.1']],
  ['Show more than one set at a time on the iPad', 'Its list and grid are the phone ones, stretched.', 'Medium', ['31.2', '31.1']],
  ['Fill the empty Search and Live screens', 'Both have room to lead people to a set.', 'Medium', ['13.1', '01.3']],
  ['Let links open in the app', 'People who have the app still land on the website.', 'Medium', ['38.1']],
  ['Bring the calendar and the artist pages to the apps', 'The website has both. The apps only have today.', 'Large', ['42.1', '42.2']],
];
