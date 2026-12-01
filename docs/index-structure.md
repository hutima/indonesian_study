# `index.html` structure notes

Navigation map for the compact Indonesian Study shell. Keep this document in
sync with `index.html` when JS-facing IDs or major sections change.

The app is intentionally much smaller than the Duff source app. Do not copy
Duff's overlay/analytics structure into this document unless that markup
actually exists here.

## Top-level layout

```
<head>
  PWA/theme metadata
  manifest + app.css + vocab-review-panel.css
<body>
  .topbar
  main.layout
    section.workspace
      .study-controls
      #settings-panel (in-flow Advanced review settings)
      nav.tabs
      #vocab-section-wrap
      #deck-actions (Shuffle and vocabulary-only Pick new 20)
      #study-panel
      #duff-review-shell (inserted dynamically after #study-panel in vocabulary mode)
      #word-list
      .study-resources
  footer
  #lesson-dialog
  #progress-dialog
  #update-dialog
  module scripts: app.js, supplemental-selector.js, vocab-review-panel.js
```

## Main study shell

### `.topbar`

- Brand / app name.
- `#offline-status` reports whether the offline shell/content cache is ready.

### `.study-controls`

- `#open-lessons`: opens the lesson/topic selector.
- `#shuffle-button`: first-class vocabulary/morphology deck shuffle control.
- `#direction-toggle`: first-class vocabulary direction control. It stays
  outside Settings because English → Indonesian is active-production practice,
  not merely an alternate display direction. The preference persists locally.
  The two directions share a canonical word/card ID but have independent SRS
  entries, confidence histories, review streaks, and due dates.
- `#open-progress`: opens the Duff-style Progress modal; gamification no
  longer occupies permanent space in the study flow.
- `#selection-summary`: compact description of the current lesson selection.
- `#shuffle-button`: Vocabulary/Morphology shuffle toggle.
- `#morph-direction-button`: Morphology direction toggle; hidden outside that
  mode.
- `#settings-panel` follows `.study-controls` as a full-width disclosure, rather
  than a floating menu. It contains Appearance, Review options, Progress tools,
  and separately disclosed Reset actions. Theme, study font, and text size use
  segmented buttons; retention and spacing use aligned switches. Preferences
  persist locally. Font and text-size preferences apply to study text and the
  smaller bottom review stats/list, while topic tiles retain uniform sizing.
- `#vocab-toolbar`: vocabulary-only settings inside the settings disclosure.
- `#spaced-toggle`: spaced vs full-deck review.
- `#direction-toggle`: tap to cycle Indonesian→English, English→Indonesian, Random.

### `nav.tabs`

Four study modes, selected with buttons carrying `data-mode`:

- `vocabulary`
- `morphology`
- `grammar`
- `reading`

### Vocabulary controls

- Personal vocabulary is selected in `#focus-grid` inside Choose topics.
  **Struggling words** and **Completed words** are independent, combinable
  tiles. The former deck dropdown is removed.
- `#vocab-section-wrap` / `#vocab-section`: lesson-vocabulary subsection
  filter (All words, Lesson words, Affix families, Formal reading, Everyday
  recognition). It is hidden when only personal vocabulary topics are selected; in a mixed
  selection it filters normal topics while retaining personal cards.

Personal focus deck data lives in `content/vocab/custom-focus.js`; maintenance
rules are in `docs/curriculum/custom-vocabulary.md`.

`#focus-limit-wrap` is a Review options row inside `#settings-panel`. It
contains the `#focus-limit-toggle` switch and `#focus-limit-summary` help text.
It is available in vocabulary mode even before selecting Struggling words.
Top 100 defaults on and persists locally; turning it off reveals the full
unresolved bank. There is no hard cap when the switch is off. The same
selection feeds the cards, word list, Progress modal, and review panel. Retention sessions use
separate scope keys for Top 100 and the full bank while sharing review history.

### `#study-panel`

Main dynamic mount for flashcards and questions. Vocabulary cards also render an
expandable **Card stats** panel here with per-card review counts, current streak,
confidence, due time, and last-seen time.

### `#duff-review-shell`

`vocab-review-panel.js` creates this in-flow section immediately after
`#study-panel` while Vocabulary mode is active. It ports the more useful Duff
bottom-panel workflow without replacing the larger Progress modal.

It contains:

- spaced-review developer controls for **Fast-forward 1 day** and
  **Fast-forward 1 week**;
- selected-deck counts for in-deck / due-now / due-later cards;
- high- vs low-confidence counts for the active vocabulary direction;
- the collapsible due-by-day histogram;
- a reviewed-card list sortable by **Last seen**, **A–Z**, or **Confidence**;
- per-row prompt/answer, due/seen/confidence metadata, and a `×` control that
  returns that card to circulation now.

All counts and rows are scoped to the same current vocabulary deck, subsection,
and Indonesian→English / English→Indonesian direction as the flashcard session.
The panel is hidden in Morphology, Grammar, and Reading modes.

### `#word-list`

Collapsible vocabulary browser grouped by selected topic and vocabulary
section. Personal groups include focus source metadata. The total uses the
same deduplicated card bank as the study queue.

### `.study-resources`

Collapsible **Lesson notes** area containing:

- `#unit-description`
- `#lesson-guide`

Progress analytics live in the dedicated modal instead of this in-flow panel.

## Lesson selector dialog

`#lesson-dialog` contains:

- `#lesson-dialog-title`
- `#close-lessons`
- `#lesson-vocab-section` (lesson vocabulary focus)
- `#select-all-topics`
- `#clear-lessons`
- `#focus-grid` (Struggling words and Completed words)
- `#lesson-grid`
- `#foundation-grid`
- `#supplemental-grid`
- `#dialog-selection-summary`
- `#done-lessons`

`#supplemental-grid` is the dedicated **Supplemental practice** group. The two
vocabulary-only lessons are defined in `content/supplemental-units.js`:
**Set phrases** and **Days & numbers**. `app.js` renders these directly into `#supplemental-grid` and owns their
selection state and click handlers. The existing supplemental presentation
module remains compatible with older installed shells. Shared surface forms keep the canonical
card ID, and `itemsForMode()` suppresses duplicate IDs when the same card is
selected through more than one lesson.

`getSelectableUnits()` adds the two personal topics to normal course topics
without treating them as new curriculum lessons. `buildFocusUnits()` resolves
shared forms against the canonical course/supplemental IDs. `selectionVocabulary()`
combines selected topics and suppresses duplicate card IDs, retaining personal
focus notes for shared cards. Topic filters apply to normal lessons; personal
cards retain curated membership. Selecting both personal topics gives 105 words
with Top 100 on, or 120 with it off.

Legacy active/completed dropdown preferences migrate once to the matching topic.
Later topic combinations persist under the existing selection key. SRS records
and the shared retention pass history keep their existing card identities;
retention batches resume independently per topic combination. Personal topics
provide vocabulary only and add no morphology, quiz, or reading exercises.

All selector groups share the same responsive grid and compact 112px tile
height. Tiles show the topic label, title, and counts, without example words.
Titles are limited to two visible lines; full titles and expandable word lists
remain available. Opening a word list does not resize the tile.

## Progress dialog

`#progress-dialog` restores the compact Duff pattern: the main study surface
has a single Progress button and analytics live in a modal.

It contains:

- `#progress-hero`: current level/title, XP progress, current and longest
  streaks, today's review count, and total scored reviews;
- `#achievement-grid` + `#achievement-count`: daily-use, review-milestone,
  streak, and card-mastery achievements;
- `#activity-grid`: the last 28 days of scored-review activity;
- `#vocab-analytics`: a 100% stacked proficiency bar plus due-by-day schedule
  for only the currently selected vocabulary deck **and direction**. It does
  not use course-wide vocabulary totals;
- `#title-ladder`: all Indonesian rank titles and XP thresholds.

New rank and achievement events use a Duff-style temporary
`.level-toast-host` celebration banner created dynamically by `app.js`.
Celebration state is persisted with the gamification record so an Undo does not
spam the same badge repeatedly; the daily badge can be earned again on a later
day.

Vocabulary review progress is stored directionally under
`vocabDirections.i2e` and `vocabDirections.e2i`. Older blended vocabulary
entries in `items` are used only as an Indonesian → English fallback until
that card is reviewed again; they are never copied into production history.

## Update dialog

`#update-dialog` is shown when the service worker has a waiting update.

- `#update-later`
- `#update-now`

The app only activates the waiting worker immediately when the user chooses
Refresh now; otherwise the old version remains usable.

## Script entry points

The page loads three modules, in this order:

```html
<script type="module" src="./app.js"></script>
<script type="module" src="./supplemental-selector.js"></script>
<script type="module" src="./vocab-review-panel.js"></script>
```

`app.js` owns the core study UI and imports the content manifest, personal focus
vocabulary, progress/SRS helpers, deck ordering, charts, lesson selection,
vocabulary section logic, and morphology helpers.

`supplemental-selector.js` is a small presentation layer that places the
supplemental vocabulary-only lessons in their own selector group while leaving
selection state and study behavior in the existing app flow.

`vocab-review-panel.js` is an additive Duff-port layer. It reads the same
persistent selection/direction/progress stores and renders the bottom review
panel. Its pure scheduling/sorting operations live in `vocab-review-state.js`,
so fast-forward and return-to-circulation use the existing progress structure
rather than creating a second SRS data model.

## Offline/cache coupling

`sw.js` precaches the shell, including all review-panel and supplemental-selector
JS assets, and accepts the content URLs supplied through `UNIT_URLS` in
`content/manifest.js`.

When adding a new runtime content module:

1. register it in `UNIT_URLS` when it belongs to the content pack;
2. ensure `sw.js` allows that URL in its `CACHE_CONTENT` validation;
3. add it to the shell as well when the module is imported directly by a page
   entry module and must be available immediately offline;
4. bump the `indonesian-study-vNN` cache name.

## Maintenance

Update this document in the same change when:

- a major in-flow section is added, removed, renamed, or reordered;
- a JS-referenced `id` is added, removed, or renamed;
- a dialog is added or removed;
- the module entry point or offline-cache relationship changes.

Line numbers are intentionally omitted: this file is a structural map, not a
snapshot of a particular formatting pass.

## Retention (v28)

`retention-toggle` in `vocab-toolbar` enables 20-card vocabulary batches (default off). `new-retention-batch` picks a fresh eligible batch, including mid-session. Batches and cleared cards persist per selection, deck, section, direction, and spacing setting, resetting at 5 AM local time. The existing review scheduler grades cards; Again records Hard and repeats the card, with spacing either on or off. The new `retention-deck.js` module is precached for offline use.

Retention passes now rest for five elapsed days across selections within each direction. Eligibility ignores normal active/due status; new batches are uniformly random from the remaining words. Daily refresh preserves this history.

## Random vocabulary direction

`direction-toggle` cycles through Indonesian → English, English → Indonesian, and Random. Random combines both directional decks. Each word has separate Indonesian → English and English → Indonesian queue entries, filtered by each direction’s due date, then shuffled together. Queue identities preserve the displayed direction through flips, retries, Undo, and retention reloads. Grading, scheduling, review rows, and retention’s five-day exclusion use the direction shown. `vocab-direction.js` supplies mode cycling. `vocab-review-identity.js` expands the combined bank and maps each directional queue entry back to its canonical word ID; both modules are part of the offline shell.

## Deck actions above the card

`#deck-actions` moves the existing `#shuffle-button` and
`#new-retention-batch` out of the settings/header into a wrapping row directly
above `#study-panel`. The row is visible in vocabulary and morphology; Pick new
20 is vocabulary-only while retention is on. Grammar and reading hide the row.
Navigation and rating buttons remain inside the panel below the card. The
existing IDs, click handlers, and shuffle preference are retained. Cache v35
includes this layout update.

Vocabulary retention navigation (cache v36): **Again →** records one Hard
review, affects confidence/history and normal scheduling exactly as Hard, and
keeps the card in the batch. This replaces the former neutral Pass behavior.

## Settings and review typography (v38)

Appearance uses `[data-theme-mode]`, `button[data-study-font]`, and
`button[data-text-size]` controls. `#theme-select` is removed. Values persist
under the original theme key and new `indonesian-study-font-v1` /
`indonesian-study-text-size-v1` keys. Medium is the existing text scale; Large
and X-Large increase study text by 12% and 25%. The review summary defaults to
14px, and reviewed vocabulary to 15px, with the chosen scale applied. Metadata
stays at 11px. `#retention-toggle` and `#spaced-toggle` preserve their IDs and
`aria-pressed` state for review-panel compatibility, and also expose switch
`aria-checked` state. Spacing now persists under `indonesian-study-spaced-v1`.
Progress export/import remains visible within Settings, and reset remains
separately disclosed with its existing confirmation. No review grading or
backup schema changes are required.

## Compact topic tiles and optional word limit (v39)

Example words are removed from topic tiles so all groups can use shorter,
uniform boxes. Top 100 moves from above the study card into Advanced review
settings → Review options as a standard switch. Turning it off includes all
115 struggling words (120 when combined with Completed); Random includes both
independent directions. The saved preference and canonical IDs are unchanged.
