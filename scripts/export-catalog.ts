/**
 * Exports the bundled catalog to JSONL files for `convex import`.
 * Run with: bun run scripts/export-catalog.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BIKES } from '../src/data/bikes';
import { GEAR_ITEMS } from '../src/data/gear';
import { ROUTES } from '../src/data/routes';

const outDir = '.convex-seed';
mkdirSync(outDir, { recursive: true });

const tables = {
  bikes: BIKES,
  gear: GEAR_ITEMS,
  routes: ROUTES,
};

for (const [table, items] of Object.entries(tables)) {
  const documents = items.map((item) => ({ id: item.id, data: item }));
  const file = join(outDir, `${table}.json`);
  writeFileSync(file, JSON.stringify(documents, null, 2));
  console.log(`${table}: ${items.length} documents -> ${file}`);
}
