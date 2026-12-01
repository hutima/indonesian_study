import { reviewIdentity } from './vocab-review-identity.js';
import { recordVocabReview } from './progress.js';

export function retentionDayKey(now = Date.now()) {
  const date = new Date(now);
  if (date.getHours() < 5) date.setDate(date.getDate() - 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function normalizeRetention(value, now = Date.now()) {
  const day = retentionDayKey(now);
  const windowMs = 5 * 86400000;
  const passedAt = Object.fromEntries(Object.entries(value?.passedAt || {}).filter(([, ts]) => Number.isFinite(ts) && ts > now - windowMs && ts <= now));
  if (value && !value.passedAt) {
    const stamp = new Date(`${value.day}T05:00:00`).getTime();
    if (stamp > now - windowMs && stamp <= now) for (const [scope, session] of Object.entries(value.sessions || {})) {
      let direction = 'i2e';
      try { direction = JSON.parse(scope)[3] || 'i2e'; } catch (_) {}
      for (const id of session?.cleared || []) passedAt[JSON.stringify([direction, id])] = stamp;
    }
  }
  if (!value || value.day !== day || !value.sessions || typeof value.sessions !== 'object') return { day, sessions: {}, passedAt };
  const sessions = Object.fromEntries(Object.entries(value.sessions).slice(-16).filter(([, session]) => session && typeof session === 'object').map(([key, session]) => {
    const ids = [...new Set((Array.isArray(session.ids) ? session.ids : []).filter(id => typeof id === 'string'))].slice(0, 20);
    const pending = [...new Set((Array.isArray(session.pending) ? session.pending : []).filter(id => ids.includes(id)))];
    const cleared = [...new Set((Array.isArray(session.cleared) ? session.cleared : []).filter(id => typeof id === 'string'))].slice(0, 10000);
    return [key, { ids, pending, cleared }];
  }));
  return { day, sessions, passedAt };
}

function asDeck(session) {
  return { active: [...session.pending], middle: [], completed: session.ids.length - session.pending.length, total: session.ids.length };
}

export function retentionDeck(cards, progress, saved, key, spaced, direction = 'i2e', { replace = false, now = Date.now(), random = Math.random } = {}) {
  const state = normalizeRetention(saved, now);
  const byId = new Map(cards.map(card => [card.id, card]));
  let session = state.sessions[key];
  if (session) {
    session.ids = session.ids.filter(id => byId.has(id));
    session.pending = session.pending.filter(id => byId.has(id));
  }
  if (!session || replace || !session.ids.length) {
    const previous = new Set(session?.ids || []);
    const cleared = session?.cleared || [];
    const done = new Set(cleared);
    const eligible = cards.filter(card => !state.passedAt[JSON.stringify([reviewIdentity(card.id, direction).direction, reviewIdentity(card.id, direction).id])]);
    const pool = [...new Set(eligible.map(card => card.id))];
    const ids = [];
    const size = Math.min(20, pool.length);
    for (let i = 0; i < size; i++) {
      const j = i + Math.floor(random() * (pool.length - i));
      [pool[i], pool[j]] = [pool[j], pool[i]];
      ids.push(pool[i]);
    }
    session = state.sessions[key] = { ids, pending: [...ids], cleared };
  }
  // Keep a bounded number of independently resumable selections/directions.
  delete state.sessions[key]; state.sessions[key] = session;
  state.sessions = Object.fromEntries(Object.entries(state.sessions).slice(-16));
  return { state, deck: asDeck(session) };
}

export function reviewRetention(progress, saved, key, action, spaced, now = Date.now(), direction = 'i2e') {
  const state = normalizeRetention(saved, now);
  const session = state.sessions[key];
  if (!session?.pending.length) return { state, progress, deck: session ? asDeck(session) : null };
  const id = session.pending.shift();
  // Vocabulary retention navigation is a negative review, just like Hard.
  const rating = action === 'next' ? 'again' : action;
  const nextProgress = recordVocabReview(progress, id, rating, spaced, now, typeof direction === 'function' ? direction(id) : direction);
  if (rating === 'know') { session.cleared = [...new Set([...session.cleared, id])]; state.passedAt[JSON.stringify([reviewIdentity(id, direction).direction, reviewIdentity(id, direction).id])] = now; }
  else session.pending.push(id);
  return { state, progress: nextProgress, deck: asDeck(session) };
}
