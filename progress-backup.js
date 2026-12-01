import { encodeBackupState, decodeBackupState } from './backup-format.js';
import { normalizeProgress } from './progress.js';
import { normalizeRetention } from './retention-deck.js';

const FORMAT = 'indonesian-study-progress-export';
const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);

export function createProgressBackup(progress, retention, now = Date.now()) {
  return {
    format: FORMAT, version: 3, app: 'indonesian',
    exportedAt: new Date(now).toISOString(),
    appState: encodeBackupState({ progress: normalizeProgress(progress), retention: normalizeRetention(retention, now) })
  };
}

export function readProgressBackup(input, now = Date.now()) {
  let progress, retention;
  if (input?.format) {
    if (input.format !== FORMAT || input.app !== 'indonesian') throw new Error('This backup belongs to another app.');
    if (input.version !== 3) throw new Error('Unsupported backup version. Update the app before importing.');
    if (input.appState?.encoding !== 'string-table-v1') throw new Error('Invalid backup encoding.');
    const state = decodeBackupState(input.appState);
    progress = state.progress;
    retention = state.retention;
    if (!isRecord(retention)) throw new Error('Invalid retention state.');
  } else {
    // Legacy v1 JSON contains progress only. Start fresh retention state instead
    // of applying cooldowns from unrelated progress already on this device.
    progress = input;
  }
  if (progress?.version !== 1 || !isRecord(progress.items)) throw new Error('Invalid progress file.');
  return { progress: normalizeProgress(progress), retention: normalizeRetention(retention, now) };
}
