import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';

/**
 * Writes the build identity for the update check. `version` is package.json's (bump it and add
 * an entry to release-notes.json for each release); `buildId` changes on every build, so a
 * deploy without a version bump still prompts open tabs to reload.
 */
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const releases = JSON.parse(readFileSync('release-notes.json', 'utf8'));
let commit = 'development';
try {
  commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
} catch {}
const builtAt = new Date().toISOString();
const buildId = `${builtAt.replace(/\D/g, '').slice(0, 14)}-${commit}`;
const release = releases.find((entry) => entry.version === pkg.version);
const info = { version: pkg.version, buildId, commit, builtAt };
mkdirSync('src/app/core/version', { recursive: true });
writeFileSync(
  'src/app/core/version/build-info.ts',
  `export const BUILD_INFO = ${JSON.stringify(info)} as const;\n`,
);
writeFileSync(
  'public/version.json',
  JSON.stringify(
    {
      ...info,
      releasedAt: release?.date ?? builtAt,
      releaseNotes: release?.notes?.tr ?? [],
      releaseNotesByLang: release?.notes ?? {},
      // Notes of every release, newest first, so a tab several versions behind sees all of them.
      releases: releases.map(({ version, date, notes }) => ({ version, date, notes })),
    },
    null,
    2,
  ),
);
