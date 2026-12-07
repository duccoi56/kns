#!/usr/bin/env node
/**
 * Build Script V6.6 — Kiểm định tự động CMS, xuất assets/content.json và gắn mã băm cache vào sw.js
 * Cách chạy: node cms/build_from_cms.js
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const CMS = __dirname;

console.log('Đang chạy kiểm định CMS QA Gate...');
execFileSync(process.execPath, [path.join(CMS, 'validate_cms.js')], { stdio: 'inherit' });

const manifest = JSON.parse(fs.readFileSync(path.join(CMS, 'manifest_cms.json'), 'utf8'));

const allLessons = [];
const allDepth = {};
for (const rel of manifest.pillarFiles) {
  const doc = JSON.parse(fs.readFileSync(path.join(CMS, rel), 'utf8'));
  for (const l of doc.lessons) {
    const { depth, ...lessonObj } = l;
    if (lessonObj.relatedTool === 'none') delete lessonObj.relatedTool;
    if (!lessonObj.id || !lessonObj.title || !lessonObj.meta) {
      throw new Error(`Invalid lesson schema in ${rel}: ${lessonObj.id}`);
    }
    allLessons.push(lessonObj);
    allDepth[lessonObj.id] = depth || {};
  }
}

const scenarios = JSON.parse(fs.readFileSync(path.join(CMS, 'scenarios.json'), 'utf8'));
const quizzes = JSON.parse(fs.readFileSync(path.join(CMS, 'quizzes.json'), 'utf8'));
const eco = JSON.parse(fs.readFileSync(path.join(CMS, 'ecosystem.json'), 'utf8'));

const bundle = {
  manifest,
  lessons: allLessons,
  lessonDepth: allDepth,
  scenarios,
  quizzes,
  situationHub: eco.situationHub,
  templates: eco.templates,
  glossary: eco.glossary,
  personaPacks: eco.personaPacks,
  guidedTracks: eco.guidedTracks,
  legal2026: eco.legal2026 || null
};

const contentPath = path.join(ROOT, 'assets', 'content.json');
fs.mkdirSync(path.dirname(contentPath), { recursive: true });
const contentStr = JSON.stringify(bundle);
fs.writeFileSync(contentPath, contentStr, 'utf8');

// Compute build hash from content.json + index.html + styles.min.css and update sw.js CACHE_NAME
const hash = crypto.createHash('sha256');
hash.update(contentStr);
const indexPath = path.join(ROOT, 'index.html');
if (fs.existsSync(indexPath)) hash.update(fs.readFileSync(indexPath));
const cssPath = path.join(ROOT, 'assets', 'styles.min.css');
if (fs.existsSync(cssPath)) hash.update(fs.readFileSync(cssPath));
const lucidePath = path.join(ROOT, 'vendor', 'lucide.min.js');
if (fs.existsSync(lucidePath)) hash.update(fs.readFileSync(lucidePath));
const shortHash = hash.digest('hex').slice(0, 8);

const swPath = path.join(ROOT, 'sw.js');
if (fs.existsSync(swPath)) {
  let sw = fs.readFileSync(swPath, 'utf8');
  const nextCache = `cam-nang-kns-v${manifest.appVersion || '6.6.0'}-${shortHash}`;
  sw = sw.replace(/const CACHE_NAME = '[^']+';/, `const CACHE_NAME = '${nextCache}';`);
  fs.writeFileSync(swPath, sw, 'utf8');
  console.log(`[SW] Updated CACHE_NAME -> ${nextCache}`);
}

const contentKB = (Buffer.byteLength(contentStr, 'utf8') / 1024).toFixed(1);
const indexKB = fs.existsSync(indexPath) ? (fs.statSync(indexPath).size / 1024).toFixed(1) : 'N/A';
console.log(`\n[CMS BUILD V6.6 OK] Synced 100%: ${allLessons.length} lessons, ${scenarios.length} scenarios, ${quizzes.length} quizzes, ${eco.templates.length} templates, ${eco.situationHub.length} hub, ${Object.keys(eco.personaPacks).length} personas, ${eco.guidedTracks.length} tracks, ${eco.glossary.length} glossary.`);
console.log(`assets/content.json: ${contentKB} KB | index.html: ${indexKB} KB`);
