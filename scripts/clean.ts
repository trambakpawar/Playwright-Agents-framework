import { rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const generatedDirectories = [
  'dist',
  'test-results',
  'playwright-report',
  'allure-results',
  'allure-report',
  'blob-report',
  ...[1, 2, 3].flatMap((shard) => [
    `test-results-shard-${shard}`,
    `playwright-report-shard-${shard}`,
    `allure-results-shard-${shard}`,
    `blob-report-shard-${shard}`,
  ]),
];

for (const directory of generatedDirectories) {
  const target = path.resolve(projectRoot, directory);
  if (!target.startsWith(`${projectRoot}${path.sep}`)) {
    throw new Error(`Refusing to clean path outside the project: ${target}`);
  }
  await rm(target, { recursive: true, force: true });
}
