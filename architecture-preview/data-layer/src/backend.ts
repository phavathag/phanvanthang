/** Dev.16 isolated Dexie implementation of the existing atomic V3 contract. */
import Dexie from 'dexie';
import {z} from 'zod';
import type {AtomicBackend, StoredSnapshot} from '../../../src/review/storage.ts';

export const QA_DB_PREFIX = 'pvt-data-qa-';
const key = 'state';
const snapshotShape = z.object({
  format: z.literal('pvt-review-v3'),
  revision: z.number().int().min(1).max(Number.MAX_SAFE_INTEGER),
  state: z.object({
    schema: z.literal(3),
    seen: z.array(z.string()),
    cards: z.record(z.string(), z.unknown()),
    completed: z.array(z.string()),
    attempts: z.array(z.unknown()),
    pinyin: z.boolean(),
    minutes: z.number().int(),
    reviewLog: z.array(z.unknown())
  })
});

/** Validate shape without using Zod's parsed copy, which may strip fields.
 * createReviewStore/readV3Backup remain responsible for semantic validation. */
function checkSnapshot(value: unknown): void {
  snapshotShape.parse(value);
}

/** This adapter cannot open any production/legacy database. */
export async function openDexieQaBackend(name: string): Promise<AtomicBackend> {
  if (!/^pvt-data-qa-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(name)) {
    throw Error('Only a synthetic QA database name is permitted');
  }
  return openLocalBackend(name);
}

// A separate, fixed-name preview checkpoint. Never open pvt-learning-v1/v2/v3.
export const PREVIEW_DATABASE = 'pvt-study-preview-v3';
export async function openDexiePreviewBackend(): Promise<AtomicBackend> {
  return openLocalBackend(PREVIEW_DATABASE);
}

async function openLocalBackend(name: string): Promise<AtomicBackend> {
  if (typeof location === 'undefined' || !['localhost','127.0.0.1'].includes(location.hostname)) {
    throw Error('QA backend requires a local test origin');
  }
  const db = new Dexie(name, {autoOpen:false});
  // Empty schema string denotes an outbound, non-auto-increment primary key.
  db.version(1).stores({data:''});
  try { await db.open(); } catch (error) { db.close(); throw error; }
  const table = db.table<unknown, string>('data');
  return {
    async read() {
      const raw = await table.get(key);
      if (raw !== undefined) checkSnapshot(raw);
      return raw;
    },
    async change(update) {
      // Dexie resolves the outer transaction only after commit.
      return await db.transaction('rw', table, async (): Promise<StoredSnapshot> => {
        const current = await table.get(key);
        if (current !== undefined) checkSnapshot(current);
        const next = update(current);
        checkSnapshot(next);
        await table.put(next, key);
        return next;
      });
    },
    close() { db.close(); }
  };
}
