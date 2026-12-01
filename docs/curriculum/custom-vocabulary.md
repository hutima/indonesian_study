# Personal focus vocabulary

The personal focus vocabulary lives in `content/vocab/custom-focus.js`. It is a
small, curated layer for words that have actually caused difficulty in lessons,
speaking/listening practice, or formal/news reading. It is **not** a replacement
for the normal lesson/PBWL vocabulary sets.

## Decks

- `ACTIVE_STRUGGLE_WORDS`: the current rotation of words worth extra attention.
- `COMPLETED_STRUGGLE_WORDS`: retired personal-only words kept for optional
  review after they leave the active rotation.
- The topic selector exposes both as independent personal vocabulary tiles.
  Either or both can be combined with normal lesson topics.

The optional **Limit struggling words to Top 100** switch lives in
Advanced review settings → Review options. It defaults on and persists locally.
It can be changed before or after selecting the Struggling words topic.
It selects up to 100 words before direction expansion: at most 100 Indonesian →
English and 100 English → Indonesian cards (200 directional cards in Random).
Turn it off to study the full unresolved bank, including less common words.
Overflow is not mastered or deleted. Completed and normal lesson decks remain
independent of this limit. The cards, word list, Progress modal, and bottom
review panel all use the same selection. Retention sessions are scoped by the
toggle; their shared five-day pass history and both directional SRS records
remain intact. The UI preference is local, like deck/direction selection; it is
not part of the progress-only JSON backup.

Common-use ranking uses a frozen proxy from the first 10,000 rows of
[Kompas word frequencies](https://github.com/ardwort/freq-dist-id/blob/master/data/kompas.1gram),
blob `cf42addb772be589b7ad131bacfda555da2abb16`. Lower ranks come first.
Phrases use their least frequent component, an approximation rather than a
measured phrase frequency. An absent form receives sentinel 10001, not an exact
frequency rank. Because this is a news corpus, a curated set of practical
everyday recall gaps has its priority score capped at 1000 (e.g. lend, wrap, tidy,
and free time). This is a common-use priority list, not an exact spoken-frequency
ranking. Ties preserve curated order. Ranks and everyday priorities live in the
focus module and require deliberate maintenance; there is no live network lookup
or automatic promotion from review results.

## Identity and longitudinal statistics

A word must have one study identity across every deck in which it appears.

1. Before adding a focus word, check whether the same Indonesian form already
   exists in any normal unit vocabulary.
2. If there is one unambiguous existing card, reuse it. The resolver does this
   automatically by normalized Indonesian form, so the focus deck inherits that
   card's permanent `id`, SRS schedule, confidence history, and per-card stats.
3. If more than one normal card has the same form, add `canonicalId` to the
   focus definition (or `preferredUnitId` only when that is genuinely the
   intended disambiguator). Never guess between homographs.
4. If the word does not exist elsewhere, it is a personal-only card. Give it a
   permanent explicit `id` when there is any chance it will later move into a
   normal lesson; otherwise the resolver uses `id-focus-<slug>`.
5. **IDs are permanent.** Do not rename or recycle an ID after it has shipped.
6. If a personal-only word is later promoted into a normal lesson, the lesson
   card must reuse the personal card's existing `id-focus-...` ID. Do not give
   the lesson copy a new ID; that would split longitudinal statistics.

Changing deck membership must never reset or copy progress. Membership is just
another view of the same card identity.

## Adding words from lessons or news

Add a word to `ACTIVE_STRUGGLE_WORDS` when there is evidence that it is an
actual retrieval/comprehension bottleneck: a missed gloss, repeated hesitation,
meaning distortion, failed active recall, or repeated need for prompting. Do
not add every new word encountered, and do not treat an isolated typo as a
vocabulary failure.

Each entry should keep:

- `form`: the Indonesian form the learner should recognize/retrieve.
- `meaning`: concise English gloss appropriate to the observed context.
- `pos`, `register`, `kind`, and `root` when useful.
- `section`: normally `reading` for formal/news vocabulary or `everyday`
  for conversational/production vocabulary.
- `source`: short provenance such as `news reading`, `production lesson`,
  or `speaking / listening lesson`.
- `note`: only when a distinction, construction, or alternate form is useful.

Prefer lemmas/useful dictionary forms when that is the thing being learned, but
keep a salient encountered form in the note when necessary (for example,
`menikmati` with `Nikmati!` noted).

## Rotating words out

Rotation is deliberate; do not auto-delete a word merely because it currently
has a good SRS streak.

When a word no longer needs special focus:

1. Check whether it exists in another normal lesson deck.
2. If **yes**, remove its definition from `ACTIVE_STRUGGLE_WORDS`. Do **not**
   add it to `COMPLETED_STRUGGLE_WORDS`; the normal lesson already keeps it
   reviewable, and its stats remain on the same canonical ID.
3. If **no**, move the definition unchanged from `ACTIVE_STRUGGLE_WORDS` to
   `COMPLETED_STRUGGLE_WORDS`. Preserve its ID and metadata.
4. To reactivate a completed personal-only word, move the same definition back
   to the active array unchanged.
5. Never delete a completed personal-only definition simply to tidy the file;
   the archive exists specifically so old focus vocabulary remains reviewable.

## Validation checklist

After editing the focus file:

- no duplicate active definitions for the same intended word;
- canonical IDs still point to real lesson cards when explicitly supplied;
- personal-only IDs have not changed;
- active/completed membership follows the rotation rule above;
- `content/manifest.js` still lists `./content/vocab/custom-focus.js` in
  `UNIT_URLS`;
- `sw.js` still precaches/allows the focus module for offline use;
- changing words does not require a progress migration.

The current seed list is based on observed lesson/news difficulty and should be
updated as the learning project continues.

## November 24, 2026 review

Reviewed assessed work through November 23; unattempted scheduled lessons were
not treated as evidence. Added 22 definitions, bringing the active rotation to
69 words. Everyday additions target preparation/readiness, seeking information
versus newly knowing it, transitive/intransitive change, postponing versus
canceling or deciding, replying, and comparative phrasing. News additions target
actor/object relationships, proposal/approval status, duration, and contrast
connectors. Card notes give short examples and relevant Jakarta alternatives.

Existing lesson and supplemental cards retain their canonical IDs; new
personal-only words have explicit permanent IDs. `lega` and `paling lambat`
were retrieved independently in repeated lessons and move unchanged into the
completed deck (2 words), preserving their original personal IDs. Earlier focus
words without evidence supporting retirement stay active. No SRS migration is
needed. Service-worker cache version 27 makes the content update discoverable
by installed copies.

## December 1, 2026 review

Reviewed the learner-provided December 1 progress export and assessed everyday,
voice, and news work through December 1. Rotated five words out and added 51,
bringing the full unresolved bank from 69 to **115 words**. The default Top 100
view contains 100 words per direction; the remaining 15 are available with
Top 100 off, on their unchanged IDs.

| Rotated word | Evidence and destination |
| --- | --- |
| ongkos | Seven correct recognition reviews, no hard/uncertain reviews, one correct reverse review; unchanged personal definition moves to Completed. |
| bahan | Seven correct recognition reviews, no hard/uncertain reviews, one correct reverse review; unchanged personal definition moves to Completed. |
| hampir | Six correct recognition reviews, no hard/uncertain reviews, one correct reverse review; unchanged personal definition moves to Completed. |
| jadwal | Seven correct recognition reviews, no hard/uncertain reviews, one correct reverse review; remains in its normal lesson on `id-t01-v11`. |
| pengeluaran | Seven correct recognition reviews, no hard/uncertain reviews, one correct reverse review; remains in its normal lesson on `id-t05-v28`. |

This is a requested maintenance rotation, not a claim of mastery in both
directions or an automatic retirement rule. Completed now contains five
personal-only words. Words with recent misses in either direction remain
active, including memutuskan, mengubah, tadinya, agar, and walaupun. Recent
lesson gaps also keep longgar, ternyata, sempat, and the newly improving
cari tahu and menyiapkan in focus.

The additions target lending versus borrowing, wrapping, returning versus
turning over, receiving versus sending, knocking, measuring versus arranging,
tidying, helping, before versus not yet, availability, gifts, checking,
replacement, reasonable prices, organizers, detours, library applications and
renewals, majority quantities, obtaining funding/approval, meeting requirements,
providing loans, deaths versus infections, public trust, outbreak control,
warnings, forecasts, recommendations, unlimited travel, eligibility, billion
versus million, and initial capital. Additional high-utility terms include
members, submitting requests, usage,
needs, according to, required, evidence, registration, loans, security, driver
licenses, validity, borrowing, notifications, and fulfilling requirements.
Each new definition records the assessed lesson date and a useful contextual
example or contrast. Existing canonical
lesson identities are reused; no progress migration is needed. No private
progress export is included in the repository. Service-worker cache version 37
makes the content update discoverable by installed copies.

## Topic selection (v38)

`buildFocusUnits()` exposes Struggling words and Completed words under stable
topic IDs (`id-focus-struggling`, `id-focus-completed`). These topic IDs are
selection containers, not new card IDs. Normal course topics and personal
vocabulary can be selected together. The old deck dropdown is removed, and its
last active/completed preference migrates once to the matching personal topic.
All overlaps still resolve to the same canonical vocabulary ID and are queued
only once per direction. The Top 100 cap affects only the Struggling membership;
it does not truncate Completed or other selected topics. Turning the cap off
restores the full unresolved bank.
