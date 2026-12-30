import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';

const root = process.cwd();
const ignoredDirs = new Set(['.git', 'node_modules']);
const secretPatterns = [
  { name: 'GitHub token', pattern: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
  { name: 'GitHub fine-grained token', pattern: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: 'OpenAI style key', pattern: /\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}\b/ },
  { name: 'AWS access key ID', pattern: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'Private key block', pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  {
    name: 'Credential assignment',
    pattern: /\b(?:password|passwd|secret|token|api[_-]?key)\s*[:=]\s*['"]?[A-Za-z0-9_\-]{8,}/i,
  },
];

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (ignoredDirs.has(entry.name)) continue;
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(fullPath));
    else if (entry.isFile()) files.push(fullPath);
  }
  return files;
}

function isTextFile(file) {
  if (statSync(file).size > 1024 * 1024) return false;
  return !readFileSync(file).includes(0);
}

function outsideCodeFences(text) {
  const lines = [];
  let inFence = false;
  for (const line of text.split('\n')) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) lines.push(line);
  }
  return lines;
}

function slugify(text) {
  return text
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function anchorsIn(text) {
  const anchors = new Set();
  for (const line of outsideCodeFences(text)) {
    const match = line.match(/^#{1,6}\s+(.*)$/);
    if (match) anchors.add(slugify(match[1]));
  }
  return anchors;
}

const allFiles = walk(root).sort();
const markdownFiles = allFiles.filter((file) => extname(file) === '.md');
const anchorCache = new Map();
const brokenLinks = [];
let linkCount = 0;

function getAnchors(file) {
  if (!anchorCache.has(file)) anchorCache.set(file, anchorsIn(readFileSync(file, 'utf8')));
  return anchorCache.get(file);
}

for (const file of markdownFiles) {
  const text = readFileSync(file, 'utf8');
  const lines = outsideCodeFences(text);
  for (const line of lines) {
    for (const match of line.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      let target = match[1].replace(/^<(.+)>$/, '$1');
      if (/^(?:https?:|mailto:)/i.test(target)) continue;
      linkCount += 1;

      const hashIndex = target.indexOf('#');
      const pathPart = hashIndex === -1 ? target : target.slice(0, hashIndex);
      const anchorPart = hashIndex === -1 ? '' : target.slice(hashIndex + 1);
      let targetFile = file;

      if (pathPart) {
        try {
          targetFile = resolve(dirname(file), decodeURIComponent(pathPart.split('?')[0]));
        } catch {
          brokenLinks.push(`${relative(root, file)}: cannot decode link ${target}`);
          continue;
        }
        if (!statSync(targetFile, { throwIfNoEntry: false })?.isFile()) {
          brokenLinks.push(`${relative(root, file)}: missing ${target}`);
          continue;
        }
      }

      if (anchorPart && extname(targetFile) === '.md') {
        let anchor;
        try {
          anchor = decodeURIComponent(anchorPart).toLowerCase();
        } catch {
          anchor = anchorPart.toLowerCase();
        }
        if (!getAnchors(targetFile).has(anchor)) {
          brokenLinks.push(`${relative(root, file)}: missing anchor ${target}`);
        }
      }
    }
  }
}

const secretFindings = [];
for (const file of allFiles.filter(isTextFile)) {
  const lines = readFileSync(file, 'utf8').split('\n');
  for (const [index, line] of lines.entries()) {
    for (const rule of secretPatterns) {
      if (rule.pattern.test(line)) {
        secretFindings.push(`${relative(root, file)}:${index + 1} (${rule.name})`);
      }
    }
  }
}

console.log(`Markdown files: ${markdownFiles.length}`);
console.log(`Local links checked: ${linkCount}`);
console.log(`Broken links: ${brokenLinks.length}`);
console.log(`Secret findings: ${secretFindings.length}`);

if (brokenLinks.length || secretFindings.length) {
  for (const item of [...brokenLinks, ...secretFindings]) console.log(`- ${item}`);
  process.exit(1);
}
