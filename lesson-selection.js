import { FOCUS_TOPIC_IDS } from './content/vocab/custom-focus.js';
import { filterVocabSection } from './vocab-sections.js';

export const SELECTION_KEY = 'indonesian-study-lessons-v1';

export function loadLessonSelection(storage, units, fallback = []) {
  let saved;
  try { saved = JSON.parse(storage.getItem(SELECTION_KEY) || 'null'); } catch { saved = null; }
  const legacyDeck = storage.getItem('indonesian-study-vocab-deck-v1');
  const migrated = Object.hasOwn(FOCUS_TOPIC_IDS, legacyDeck) ? FOCUS_TOPIC_IDS[legacyDeck] : null;
  const ids = normalizeLessonIds(migrated ? [migrated] : saved, units, fallback);
  if (legacyDeck != null) {
    storage.setItem(SELECTION_KEY, JSON.stringify(ids));
    storage.removeItem('indonesian-study-vocab-deck-v1');
  }
  return ids;
}

export function topicLabel(unit) {
  return unit.focusDeck ? 'Personal vocabulary' : unit.supplemental ? 'Supplemental'
    : unit.bookTopic ? `Topik ${unit.bookTopic}` : `Foundation ${unit.level}`;
}

export function selectionVocabulary(units, ids, section = 'all') {
  const byId = new Map();
  for (const unit of selectedUnits(units, ids)) {
    // Personal decks keep their curated membership when a lesson filter is set.
    const cards = unit.focusDeck ? unit.vocabulary : filterVocabSection(unit.vocabulary, section);
    for (const card of cards) {
      if (!byId.has(card.id)) byId.set(card.id, card);
      else if (card.focusSource) byId.set(card.id, { ...byId.get(card.id), focusSource: card.focusSource, focusNote: card.focusNote });
    }
  }
  return [...byId.values()];
}

export function normalizeLessonIds(ids, units, fallback = []) {
  const allowed = new Set(units.map(unit => unit.id));
  if (!Array.isArray(ids)) return fallback.filter(id => allowed.has(id));
  const chosen = new Set(ids.filter(id => typeof id === 'string' && allowed.has(id)));
  return units.filter(unit => chosen.has(unit.id)).map(unit => unit.id);
}
export function selectedUnits(units, ids) {
  const chosen = new Set(ids);
  return units.filter(unit => chosen.has(unit.id));
}
export function itemsForMode(units, ids, mode) {
  const items = selectedUnits(units, ids).flatMap(unit => mode === 'reading' ? unit.readings : unit[mode] || []);
  const seen = new Set();
  return items.filter(item => {
    if (!item?.id || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}
export function nextLessonId(units, ids) {
  if (ids.length !== 1) return null;
  const index = units.findIndex(unit => unit.id === ids[0]);
  return index >= 0 && index < units.length - 1 ? units[index + 1].id : null;
}
