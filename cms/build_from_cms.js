#!/usr/bin/env node
/**
 * Build Script V6.8 — Kiểm định tự động CMS, xuất dữ liệu tách mô-đun (assets/data/*) & gắn mã băm cache vào sw.js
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

const dataDir = path.join(ROOT, 'assets', 'data');
const pillarsDir = path.join(dataDir, 'pillars');
fs.mkdirSync(pillarsDir, { recursive: true });

const allLessons = [];
const allDepth = {};
const lessonIndex = [];

for (const rel of manifest.pillarFiles) {
  const doc = JSON.parse(fs.readFileSync(path.join(CMS, rel), 'utf8'));
  const pillarLessons = [];
  const pillarDepth = {};
  let pillarId = '';

  for (const l of doc.lessons) {
    const { depth, ...lessonObj } = l;
    if (lessonObj.relatedTool === 'none') delete lessonObj.relatedTool;
    if (!lessonObj.id || !lessonObj.title || !lessonObj.meta) {
      throw new Error(`Invalid lesson schema in ${rel}: ${lessonObj.id}`);
    }
    pillarId = lessonObj.pillarId;
    allLessons.push(lessonObj);
    allDepth[lessonObj.id] = depth || {};
    pillarLessons.push(lessonObj);
    pillarDepth[lessonObj.id] = depth || {};

    // Lightweight index entry for instant cold-start (Home, Library, Search, Flashcards, Tracks)
    lessonIndex.push({
      id: lessonObj.id,
      pillarId: lessonObj.pillarId,
      title: lessonObj.title,
      level: lessonObj.level,
      readTime: lessonObj.readTime,
      flashQ: lessonObj.flashQ,
      flashA: lessonObj.flashA,
      whenNotToUse: (depth && depth.whenNotToUse) ? depth.whenNotToUse : '',
      summary: lessonObj.summary,
      stages: lessonObj.stages,
      prerequisites: lessonObj.prerequisites || [],
      relatedTool: lessonObj.relatedTool,
      related: lessonObj.related || [],
      meta: lessonObj.meta
    });
  }

  if (pillarId) {
    fs.writeFileSync(
      path.join(pillarsDir, `${pillarId}.json`),
      JSON.stringify({ pillarId, lessons: pillarLessons, lessonDepth: pillarDepth }),
      'utf8'
    );
  }
}

const scenarios = JSON.parse(fs.readFileSync(path.join(CMS, 'scenarios.json'), 'utf8'));
const quizzes = JSON.parse(fs.readFileSync(path.join(CMS, 'quizzes.json'), 'utf8'));
const eco = JSON.parse(fs.readFileSync(path.join(CMS, 'ecosystem.json'), 'utf8'));

// 1) Lightweight startup bundle: assets/data/core.json
const coreBundle = {
  manifest,
  lessonIndex,
  situationHub: eco.situationHub,
  templates: eco.templates,
  glossary: eco.glossary,
  personaPacks: eco.personaPacks,
  guidedTracks: eco.guidedTracks,
  legal2026: eco.legal2026 || null
};
const coreStr = JSON.stringify(coreBundle);
fs.writeFileSync(path.join(dataDir, 'core.json'), coreStr, 'utf8');

// 2) Lazy-loaded assessment bundles
const scenariosStr = JSON.stringify(scenarios);
const quizzesStr = JSON.stringify(quizzes);
fs.writeFileSync(path.join(dataDir, 'scenarios.json'), scenariosStr, 'utf8');
fs.writeFileSync(path.join(dataDir, 'quizzes.json'), quizzesStr, 'utf8');

// 3) Full legacy content.json (kept for external CMS export/compatibility, not pre-cached in SW)
const fullBundle = {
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
const contentStr = JSON.stringify(fullBundle);
fs.writeFileSync(path.join(ROOT, 'assets', 'content.json'), contentStr, 'utf8');

// Compute build hash across core, split files, HTML, CSS, and JS modules
const hash = crypto.createHash('sha256');
hash.update(coreStr);
hash.update(scenariosStr);
hash.update(quizzesStr);
for (const pFile of fs.readdirSync(pillarsDir).sort()) {
  if (pFile.endsWith('.json')) {
    hash.update(fs.readFileSync(path.join(pillarsDir, pFile)));
  }
}
for (const relPath of [
  'index.html',
  'assets/styles.min.css',
  'assets/js/utils.js',
  'assets/js/diagrams.js',
  'vendor/lucide.min.js'
]) {
  const full = path.join(ROOT, relPath);
  if (fs.existsSync(full)) hash.update(fs.readFileSync(full));
}
const shortHash = hash.digest('hex').slice(0, 8);

const swPath = path.join(ROOT, 'sw.js');
if (fs.existsSync(swPath)) {
  let sw = fs.readFileSync(swPath, 'utf8');
  const nextCache = `cam-nang-kns-v${manifest.appVersion || '6.8.0'}-${shortHash}`;
  sw = sw.replace(/const CACHE_NAME = '[^']+';/, `const CACHE_NAME = '${nextCache}';`);
  fs.writeFileSync(swPath, sw, 'utf8');
  console.log(`[SW] Updated CACHE_NAME -> ${nextCache}`);
}

const coreKB = (Buffer.byteLength(coreStr, 'utf8') / 1024).toFixed(1);
const contentKB = (Buffer.byteLength(contentStr, 'utf8') / 1024).toFixed(1);
const indexKB = fs.existsSync(path.join(ROOT, 'index.html')) ? (fs.statSync(path.join(ROOT, 'index.html')).size / 1024).toFixed(1) : 'N/A';
console.log(`\n[CMS BUILD V6.8 OK] core.json: ${coreKB} KB (vs full ${contentKB} KB) | index.html: ${indexKB} KB | 8 pillar shards + scenarios + quizzes.`);
