import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SERVER_FILE = path.join(ROOT_DIR, 'server', 'src', 'shared', 'permissions', 'permissions.ts');
const CLIENT_FILE = path.join(ROOT_DIR, 'client', 'src', 'shared', 'permissions', 'permissions.ts');

function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
}

function extractPermissions(source, label) {
  const withoutComments = stripComments(source);
  const blockMatch = withoutComments.match(/export const PERMISSIONS = \{([\s\S]*?)\} as const;/);
  if (!blockMatch) {
    console.error(`Permissions check failed: PERMISSIONS object not found in ${label}.`);
    process.exit(1);
  }
  const entries = [];
  const entryPattern = /([A-Za-z_][A-Za-z0-9_]*)\s*:\s*'([^']+)'/g;
  let match;
  while ((match = entryPattern.exec(blockMatch[1])) !== null) {
    entries.push({ key: match[1], value: match[2] });
  }
  return entries;
}

function duplicatesOf(values) {
  const seen = new Set();
  const duplicates = new Set();
  for (const value of values) {
    if (seen.has(value)) duplicates.add(value);
    seen.add(value);
  }
  return [...duplicates].sort();
}

const serverEntries = extractPermissions(
  fs.readFileSync(SERVER_FILE, 'utf8'),
  'server permissions',
);
const clientEntries = extractPermissions(
  fs.readFileSync(CLIENT_FILE, 'utf8'),
  'client permissions',
);

const problems = [];

const serverDuplicateKeys = duplicatesOf(serverEntries.map((entry) => entry.key));
const clientDuplicateKeys = duplicatesOf(clientEntries.map((entry) => entry.key));
const serverDuplicateValues = duplicatesOf(serverEntries.map((entry) => entry.value));
const clientDuplicateValues = duplicatesOf(clientEntries.map((entry) => entry.value));
if (serverDuplicateKeys.length)
  problems.push(`duplicate keys in server file: ${serverDuplicateKeys.join(', ')}`);
if (clientDuplicateKeys.length)
  problems.push(`duplicate keys in client file: ${clientDuplicateKeys.join(', ')}`);
if (serverDuplicateValues.length)
  problems.push(`duplicate identifiers in server file: ${serverDuplicateValues.join(', ')}`);
if (clientDuplicateValues.length)
  problems.push(`duplicate identifiers in client file: ${clientDuplicateValues.join(', ')}`);

const serverByKey = new Map(serverEntries.map((entry) => [entry.key, entry.value]));
const clientByKey = new Map(clientEntries.map((entry) => [entry.key, entry.value]));

const onlyInServer = [...serverByKey.keys()].filter((key) => !clientByKey.has(key)).sort();
const onlyInClient = [...clientByKey.keys()].filter((key) => !serverByKey.has(key)).sort();
if (onlyInServer.length)
  problems.push(
    `identifiers missing from client file: ${onlyInServer
      .map((key) => `${key} ('${serverByKey.get(key)}')`)
      .join(', ')}`,
  );
if (onlyInClient.length)
  problems.push(
    `identifiers missing from server file: ${onlyInClient
      .map((key) => `${key} ('${clientByKey.get(key)}')`)
      .join(', ')}`,
  );

for (const key of [...serverByKey.keys()].filter((k) => clientByKey.has(k)).sort()) {
  if (serverByKey.get(key) !== clientByKey.get(key)) {
    problems.push(
      `value mismatch for ${key}: server '${serverByKey.get(key)}' vs client '${clientByKey.get(key)}'`,
    );
  }
}

if (problems.length > 0) {
  console.error('Permissions consistency check failed (server file is the source of truth):');
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error(
    'Update server/src/shared/permissions/permissions.ts first, synchronise the client file, then re-run npm run ci.',
  );
  process.exit(1);
}

if (serverEntries.length !== 129) {
  console.error(
    `Permissions consistency check failed: expected 129 identifiers, found ${serverEntries.length}.`,
  );
  process.exit(1);
}

console.log(
  `Permissions consistency check passed: ${serverEntries.length} identifiers match between server and client.`,
);
