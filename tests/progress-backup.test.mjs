import test from 'node:test';
import assert from 'node:assert/strict';
import { createProgressBackup, readProgressBackup } from '../progress-backup.js';
import { normalizeProgress, recordVocabReview } from '../progress.js';
import { normalizeRetention } from '../retention-deck.js';

const now = new Date('2026-12-01T12:00:00').getTime();
test('v3 backups restore both vocab directions, quiz/XP and five-day retention history', () => {
  let progress = recordVocabReview(normalizeProgress(null), 'id-u01-voc-buku', 'know', true, now, 'i2e');
  progress = recordVocabReview(progress, 'id-u01-voc-buku', 'again', true, now, 'e2i');
  const retention = normalizeRetention(null, now);
  retention.passedAt['["i2e","id-u01-voc-buku"]'] = now - 86400000;
  retention.sessions.scope = { ids: ['id-u01-voc-buku'], pending: [], cleared: ['id-u01-voc-buku'] };
  const backup = createProgressBackup(progress, retention, now);
  assert.equal(backup.version, 3);
  assert.deepEqual(readProgressBackup(JSON.parse(JSON.stringify(backup)), now), { progress, retention });
});
test('legacy v1 exports import and invalid/future/foreign backups fail', () => {
  const legacy = { version: 1, items: { 'old-card': { correct: 3, wrong: 2 } } };
  assert.deepEqual(readProgressBackup(legacy, now).progress, normalizeProgress(legacy));
  assert.deepEqual(readProgressBackup(legacy, now).retention, normalizeRetention(null, now));
  const backup = createProgressBackup(normalizeProgress(null), null, now);
  for (const bad of [{...backup,version:4}, {...backup,app:'duff'}, {...backup,format:'greek-flashcards-progress-export'}, {version:1,items:[]}, {...backup,appState:{}}]) {
    assert.throws(() => readProgressBackup(bad, now));
  }
});
