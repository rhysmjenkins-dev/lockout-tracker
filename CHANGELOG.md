# Changelog

## v2.4-beta.5 — 2026-12-16

### Late-join scores

- Replaying a deleted hand now updates the starting score of players who joined later. The calculation uses each participant's running total before the join, including any earlier late starts. Players joining together receive the same rounded average.
- Hand entry, Current Scores, the floating tally, the Scores table and the Worm graph use the corrected starts after a save, edit, deletion or reload. No changes are applied to completed games.
- With Apps Script 2.2.1, the tracker can save a changed start by re-saving the confirmed hand once with the same scores, note and lockout. If it cannot verify the correction, it warns the scorer before another player joins or the session ends.

### Responsiveness

- Removed fixed waits after confirmed edits and late joins. Editing session notes or tags skips the photo save when the photo is unchanged.
- Screens open immediately with a shorter transition and respect reduced motion. Players, Stats, Head-to-Head and Compare can load independent data together. Expired views avoid duplicate refreshes.
- The player picker builds the host list in one pass. Photos and podcast durations load as they approach the screen. Returning to Podcasts keeps the playback position.
- Graphs draw when ready and skip replaced canvases. Desktop score order, mobile entry order, drafts and scoring rules are unchanged.

### Apps Script 2.2.2

- The separate backend update saves corrected starts in the original hand operation and checks them again before calculating the final scores and Elo. It reuses hand data when editing, deleting or adding a player, groups contiguous deletions and counts rated hands for all players in one pass.
- Elo and Compare can request smaller responses. Full history and the original responses remain available. The browser also works with Apps Script 2.2.1. The server optimisations require a separate Apps Script deployment. No Sheet layout change is needed.

### Checks

- Tested the replay from hand 3 that changes a hand 4 starting score from 4 to 12, including a reload, false lockout, No Lockout, an unchanged average and a conflicting save.
- Compared desktop and mobile gameplay, graphs, profiles, navigation, photo saves, audio playback, session closure and Elo with the previous beta using offline data.

## v2.4-beta.4 — 2026-12-08

### Hand entry

- On desktop, **Current Scores** and the matching score-entry rows sort from lowest running total to highest. Players with tied scores keep their original relative order.
- On mobile, score-entry rows stay in the original player order. Scores already entered, the selected lockout option and the hand note are preserved when resizing the window.

## v2.4-beta.3 — 2026-12-02

### Hand entry

- Added **No Lockout** to hand entry and editing. Everyone keeps their revealed score, with no lockout winner or penalty. Hand History shows the outcome in active and completed sessions.
- **No Lockout** lines up with the players' **Locked Out** controls on phones and desktops.
- The hand number is centred above score entry, with the Instructions icon on the left. On phones, the arrow on the right collapses or expands the form and keeps the current entries.
- On phones, the compact score field sits on the left and **Locked Out** sits on the right beneath each player's name.

### Rules

- Added the one-card rule to Official Rules and score-entry guidance. If everyone has one card when the draw pile runs out, players reveal their cards and score their points. After a reshuffle, players can agree to shorten the draw pile when a substantial portion remains. Normal play resumes if anyone gains a card.

### Deployment

- Requires Apps Script 2.2.1. The existing spreadsheet schema supports this release.

## v2.4-beta.2 — 2026-12-02

### Hand entry

- **Instructions** opens a popout beside the hand number. Close it with the button, Escape or a click outside.
- On desktop, **Current Scores** starts alongside the hand heading. Each total lines up with the matching player's score entry field and updates when a hand is saved.

## v2.4-beta.1 — 2026-12-01

### Game screen

- Mobile hand entry and hand editing use narrower score fields and place **Locked Out** beside them.
- The hand forms accept entered scores from **−2** to **999**. Older scores above 999 can be kept when editing an existing hand.
- On desktop, one panel combines score entry on the left with current totals on the right. Instructions, the hand note and Submit span the full panel.
- On wide screens, the floating tally uses a transparent background, compact avatar spacing and larger white scores.

### Elo and session setup

- Elo Rating History uses 12 distinct colours, dashed lines when colours are reused and smaller points on mobile. Legend toggling and chart tooltips are available.
- New Session has a scrollable player list with search above it. Selections stay checked while filtering the roster.

### Appearance

- Score fields, notes and other text entry controls use white backgrounds. Scrollbars use light tracks with grey thumbs, and Locked Out selectors have white centres with a coloured dot when selected.

## v2.3 — 2026-12-01

Promoted the tested beta build to stable after a live game.

### Game screen

- Scrolling over a score field leaves its value in place when entering or editing a hand.
- A fixed tally keeps player scores visible beside the game on wide screens.
- Session Statistics moved below the graphs and above Hand History.
- Mobile players can collapse hand entry and reopen it with their scores, lockout selection and note intact.
- The Worm and Manhattan plots align on mobile in active and completed sessions. The Worm keeps its end scores.

### Christmas theme

- Added falling snow, snowbanks, taller trees with red tinsel, baubles, lights and snow that settles on the menu and Resume buttons. A sleigh and reindeer appear on wide screens.
- The **Christmas theme** switch remembers your choice in this browser. Reduced-motion settings keep decorations still.
- The theme retires automatically at midnight UK time on January 1, 2027.

## v2.3-beta.2 — 2026-11-30

### Christmas theme

- Added a cranberry header, red tinsel and baubles, warm LED lights, falling snow and snowbanks along the bottom of the screen.
- Decorated larger trees and added a small sleigh with two reindeer on wide screens. Snow settles on the home menu and Resume buttons.
- The **Christmas theme** button switches between the seasonal and standard look and remembers your choice in this browser.
- The site returns to the standard look automatically on January 1, 2027, at midnight UK time. Reduced-motion settings keep the decorations still.

## v2.3-beta.1 — 2026-11-30

### Game screen

- Scrolling over a score field keeps the entered score in both the new-hand and edit-hand forms.
- A fixed player tally on wide screens shows each player's running score while scrolling through an active game.
- Session Statistics now sits below the graphs and above Hand History.
- On mobile, tap the current hand heading to collapse or reopen hand entry. Scores, the selected lockout player and the hand note are preserved when you reopen it.
- On mobile, the Worm and Manhattan plots align in active and completed sessions. The Worm still shows the scores at the ends of its lines.

### Release

- The site footer displays the frontend release version. Stylesheets and scripts use versioned URLs so browsers fetch the beta assets.
- Verified all five changes in Chromium at desktop and mobile widths using a sample session.

## Earlier releases

- [v2.2 stable](https://github.com/rhysmjenkins-dev/lockout-tracker/releases/tag/v2.2)
- [v2.1](https://github.com/rhysmjenkins-dev/lockout-tracker/releases/tag/v2.1)
- [v2.0](https://github.com/rhysmjenkins-dev/lockout-tracker/releases/tag/v2.0)
