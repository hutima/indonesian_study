export const DIRECTION_MODES = ['i2e', 'e2i', 'random'];
export function normalizeDirectionMode(value) { return DIRECTION_MODES.includes(value) ? value : 'i2e'; }
export function nextDirectionMode(value) { return DIRECTION_MODES[(DIRECTION_MODES.indexOf(normalizeDirectionMode(value)) + 1) % DIRECTION_MODES.length]; }
export function cardDirection(mode, id, assignments = {}, random = Math.random) {
  if (mode !== 'random') return mode === 'e2i' ? 'e2i' : 'i2e';
  if (!['i2e', 'e2i'].includes(assignments[id])) assignments[id] = random() < .5 ? 'i2e' : 'e2i';
  return assignments[id];
}
export function normalizeAssignments(value) {
  return Object.fromEntries(Object.entries(value && typeof value === 'object' && !Array.isArray(value) ? value : {})
    .filter(([id, dir]) => id && !['__proto__', 'constructor', 'prototype'].includes(id) && ['i2e', 'e2i'].includes(dir)).slice(-20000));
}
