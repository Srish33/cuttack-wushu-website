import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 250 * 1024;
const ROOT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMAGE_DIR = path.join(ROOT_DIR, 'client', 'public', 'assets', 'images');
const IMAGE_EXTENSIONS = new Set(['.avif', '.gif', '.jpeg', '.jpg', '.png', '.svg', '.webp']);

function collectFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(fullPath));
    } else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

const violations = [];
let checkedCount = 0;

for (const filePath of collectFiles(IMAGE_DIR)) {
  checkedCount += 1;
  const sizeBytes = fs.statSync(filePath).size;
  if (sizeBytes > MAX_BYTES) {
    violations.push({
      file: path.relative(ROOT_DIR, filePath).replace(/\\/g, '/'),
      sizeKb: Math.round(sizeBytes / 1024),
    });
  }
}

if (violations.length > 0) {
  console.error(`Image size check failed: ${violations.length} file(s) exceed 250 KB:`);
  for (const violation of violations) {
    console.error(`  - ${violation.file} (${violation.sizeKb} KB)`);
  }
  process.exit(1);
}

console.log(`Image size check passed: ${checkedCount} image(s) all <= 250 KB.`);
