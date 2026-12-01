import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { encodeBackupState, decodeBackupState } from '../backup-format.js';

test('backup encoding preserves separate directions, lapse/cycle state, history and resume cursors', () => {
  const id = 'long-stable-card-identity-λυω-present-active';
  const progress = { seenCount: 8, passCount: 3, dueAt: 1796000000123, inRelearn: true, relearnLeft: 2, leechDrill: true, confidenceHistory: [0, .5, 1], cycleFacesPassed: [id], cycleFaceSamples: { [id]: [.5, 1] } };
  const state = { selectedKeys: ['17'], globalWordProgress: { g2e: { [id]: progress }, e2g: { [id]: { ...progress, seenCount: 2 } } }, globalWordMarks: { g2e: { [id]: 'known' } }, deckStates: { selection: { deckIds: [id], currentIdx: 0 } }, retentionSessions: { selection: { ids: [id], pending: [id], passedAt: { [id]: 1796000000000 } } }, paradigmStepStats: { byLemma: { λύω: { attempts: [{ at: 1796000000000, dims: { tense: 1 } }] } } }, appUsageStats: { totalMs: 3210, studySessionHistory: [{ startedAt: 123, durationMs: 456 }] } };
  const before = JSON.stringify(state);
  const packed = encodeBackupState(state);
  assert.ok(packed.strings.includes(id));
  assert.deepEqual(decodeBackupState(JSON.parse(JSON.stringify(packed))), state);
  assert.equal(JSON.stringify(state), before, 'export must not mutate live history');
  assert.ok(JSON.stringify(packed).length < before.length);
});

test('literal tokens, unicode, reserved object keys and empty states round trip', () => {
  const state = JSON.parse('{"~0":"~abc","~~":"~","__proto__":{"constructor":"ἀγάπη"},"empty":{},"list":[null,false,0,"~0"]}');
  const decoded = decodeBackupState(JSON.parse(JSON.stringify(encodeBackupState(state))));
  assert.deepEqual(decoded, state);
  assert.equal(Object.getPrototypeOf(decoded), Object.prototype);
  assert.equal(Object.hasOwn(decoded, '__proto__'), true);
  assert.deepEqual(decodeBackupState(encodeBackupState({})), {});
});

test('legacy plain state is accepted and malformed/future encodings are rejected', () => {
  const old = { selectedKeys: [], globalWordProgress: {} };
  assert.equal(decodeBackupState(old), old);
  for (const bad of [
    { encoding: 'future', strings: [], data: {} },
    { encoding: 'string-table-v1', strings: [1], data: {} },
    { encoding: 'string-table-v1', strings: [], data: { key: '~0' } },
    { encoding: 'string-table-v1', strings: ['x'], data: { key: '~00' } },
    { encoding: 'string-table-v1', strings: ['name'], data: { name: 1, '~0': 2 } }
  ]) assert.throws(() => decodeBackupState(bad));
});
