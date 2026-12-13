import fs from 'node:fs';
import path from 'node:path';

const MAX_LINES = 400;
const ROOT_DIR = process.cwd();
const TARGET_DIRS = ['client/src', 'server/src', 'scripts'];
const CODE_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.css']);

function collectFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'coverage') {
      continue;
    }
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(fullPath));
    } else if (CODE_EXTENSIONS.has(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }
  return files;
}

const violations = [];
let checkedCount = 0;

for (const relDir of TARGET_DIRS) {
  const absDir = path.join(ROOT_DIR, relDir);
  for (const filePath of collectFiles(absDir)) {
    checkedCount += 1;
    const content = fs.readFileSync(filePath, 'utf8');
    const lineCount = content.length === 0 ? 0 : content.split(/\r?\n/).length;
    if (lineCount > MAX_LINES) {
      violations.push({
        file: path.relative(ROOT_DIR, filePath).replace(/\\/g, '/'),
        lines: lineCount,
      });
    }
  }
}

if (violations.length > 0) {
  console.error(`File size check failed: ${violations.length} file(s) exceed ${MAX_LINES} lines:`);
  for (const v of violations) {
    console.error(`  - ${v.file}: ${v.lines} lines`);
  }
  process.exit(1);
}

console.log(`File size check passed: ${checkedCount} source file(s) all <= ${MAX_LINES} lines.`);
