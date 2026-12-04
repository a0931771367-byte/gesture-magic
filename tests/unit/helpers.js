import { readFileSync } from 'node:fs';
import { loadData } from '../../src/data/loader.js';
export const loadTestData = () => loadData('', async (n) => JSON.parse(readFileSync(new URL(`../../public/data/${n}.json`, import.meta.url), 'utf8')));
