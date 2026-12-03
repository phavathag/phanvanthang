/** Browser-only QA entry; never imported by the React learner shell. */
import {openDexieQaBackend} from './backend';
import {createReviewStore, openReviewBackend, V3_DATABASE} from '../../../src/review/storage.ts';
import {readCatalog} from '../../../src/core/learning.ts';
import rawCatalog from '../../../content/foundation.json';

if (!['localhost','127.0.0.1'].includes(location.hostname)) throw Error('Local QA only');
const catalog = readCatalog(rawCatalog);

// The native backend is exercised only by the automated fixture in a fresh browser context.
Object.assign(globalThis, {PVTDataQA: {
  catalog,
  async open(kind: 'native' | 'dexie', name: string) {
    if (kind !== 'native' && kind !== 'dexie') throw Error('Unknown QA backend');
    const backend = kind === 'native' ? await openReviewBackend() : await openDexieQaBackend(name);
    return {backend, store:createReviewStore(catalog, backend), name:kind==='native'?V3_DATABASE:name};
  },
  openDexieQaBackend
}});
