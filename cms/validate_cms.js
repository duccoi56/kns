#!/usr/bin/env node
/**
 * CMS Automated QA Gate (V6.6)
 * Chạy: node cms/validate_cms.js
 * Kiểm tra:
 *  1) 64/64 chuyên đề (8 trụ cột × 8 bài) đủ schema 5 tầng + relatedTool + microAction + 0 vòng lặp prerequisites (DAG)
 *  2) 120 câu trắc nghiệm: phân bố đều A/B/C/D, dài nhất <= 38%, ngắn nhất >= 10%, 0 đuôi độn "; …" lặp lại
 *  3) 16 kịch bản (3 vòng · 112 nút): phân bố đều A/B/C, dài nhất <= 40%, 0 nút không đi tới được
 *  4) 0 chuỗi còn sót markdown "**...**" trong toàn bộ dữ liệu CMS
 *  5) 0 con số/nhãn cố định lỗi thời ("40 thẻ", "(5 thẻ)", "5/5 bài", "3 Bộ Cẩm nang", "V5.0") trong index.html
 */
const fs = require('fs');
const path = require('path');

const CMS = __dirname;
const ROOT = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(CMS, 'manifest_cms.json'), 'utf8'));

let errors = 0;
function fail(msg) {
  console.error('  [FAIL]', msg);
  errors++;
}
function pass(msg) {
  console.log('  [PASS]', msg);
}

console.log('=== 1. KIỂM ĐỊNH 64 CHUYÊN ĐỀ 5 TẦNG + DAG TIÊN QUYẾT ===');
let lessonCount = 0;
const missingDepth = [];
const missingTool = [];
const missingMicro = [];
const prereqGraph = {};
const lessonPillarMap = new Map();

for (const rel of manifest.pillarFiles) {
  const doc = JSON.parse(fs.readFileSync(path.join(CMS, rel), 'utf8'));
  for (const l of doc.lessons) {
    lessonCount++;
    const okDepth =
      l.id && l.title && l.meta &&
      typeof l.mechanism === 'string' && l.mechanism.trim().length >= 40 &&
      l.contrast && l.contrast.weak && l.contrast.strong &&
      l.depth && l.depth.before && l.depth.after && l.depth.edge && l.depth.whenNotToUse;
    if (!okDepth) missingDepth.push(l.id || rel);
    if (!l.relatedTool || l.relatedTool === 'none') missingTool.push(l.id || rel);
    if (!l.microAction || !l.microAction.prompt || !l.microAction.deliverable) missingMicro.push(l.id || rel);
    prereqGraph[l.id] = Array.isArray(l.prerequisites) ? l.prerequisites : [];
    lessonPillarMap.set(l.id, l.pillarId);
  }
}

if (lessonCount < 64) fail(`Số lượng chuyên đề (${lessonCount}) nhỏ hơn chuẩn (64 bài).`);
if (missingDepth.length > 0) fail(`${missingDepth.length}/${lessonCount} bài thiếu 5 tầng: ${missingDepth.join(', ')}`);
else pass(`${lessonCount}/${lessonCount} chuyên đề đạt chuẩn 5 tầng đầy đủ.`);

if (missingTool.length > 0) fail(`${missingTool.length}/${lessonCount} bài thiếu relatedTool: ${missingTool.join(', ')}`);
else pass(`${lessonCount}/${lessonCount} chuyên đề đã gắn công cụ thực hành (relatedTool).`);

if (missingMicro.length > 0) fail(`${missingMicro.length}/${lessonCount} bài thiếu microAction: ${missingMicro.join(', ')}`);
else pass(`${lessonCount}/${lessonCount} chuyên đề có bài tập vi mô 2 phút (microAction).`);

// DAG cycle check on prerequisites
const visitState = {}; // 0=unvisited, 1=visiting, 2=done
const cycleNodes = [];
function dfs(u) {
  visitState[u] = 1;
  for (const v of (prereqGraph[u] || [])) {
    if (!(v in prereqGraph)) continue;
    if (visitState[v] === 1) cycleNodes.push(`${u}->${v}`);
    else if (!visitState[v]) dfs(v);
  }
  visitState[u] = 2;
}
for (const id of Object.keys(prereqGraph)) {
  if (!visitState[id]) dfs(id);
}
if (cycleNodes.length > 0) fail(`Phát hiện ${cycleNodes.length} vòng lặp trong prerequisites: ${cycleNodes.slice(0, 8).join(', ')}`);
else pass(`Đồ thị bài tiên quyết (prerequisites) là DAG sạch (0 vòng lặp).`);

console.log('\n=== 2. KIỂM ĐỊNH 120 CÂU TRẮC NGHIỆM ===');
const quizzes = JSON.parse(fs.readFileSync(path.join(CMS, 'quizzes.json'), 'utf8'));
const qDist = [0, 0, 0, 0];
let qLongestCorrect = 0;
let qShortestCorrect = 0;
const tailCounts = {};
for (const q of quizzes) {
  qDist[q.correct] = (qDist[q.correct] || 0) + 1;
  const lens = q.options.map(o => o.length);
  const maxLen = Math.max(...lens);
  const minLen = Math.min(...lens);
  if (lens[q.correct] === maxLen) qLongestCorrect++;
  if (lens[q.correct] === minLen) qShortestCorrect++;
  q.options.forEach((o, idx) => {
    if (idx !== q.correct && o.includes('; ')) {
      const tail = o.split('; ').slice(1).join('; ').trim();
      tailCounts[tail] = (tailCounts[tail] || 0) + 1;
    }
  });
}
const qLongestPct = (qLongestCorrect / quizzes.length) * 100;
const qShortestPct = (qShortestCorrect / quizzes.length) * 100;
const qPcts = qDist.map(c => ((c / quizzes.length) * 100).toFixed(1) + '%');
const qBalanced = qDist.every(c => (c / quizzes.length) >= 0.20 && (c / quizzes.length) <= 0.35);
if (!qBalanced) fail(`Phân bố đáp án A/B/C/D lệch: ${qDist.join('/')} (${qPcts.join(', ')})`);
else pass(`Phân bố đáp án A/B/C/D cân bằng: ${qDist.join('/')} (${qPcts.join(', ')})`);

if (qLongestPct > 38) fail(`Thiên lệch độ dài trắc nghiệm cao: ${qLongestCorrect}/${quizzes.length} (${qLongestPct.toFixed(1)}%) > 38%`);
else pass(`Tỷ lệ đáp án dài nhất là đúng: ${qLongestCorrect}/${quizzes.length} (${qLongestPct.toFixed(1)}%) <= 38%`);

if (qShortestPct < 10) fail(`Đáp án ngắn nhất hiếm khi đúng (${qShortestCorrect}/${quizzes.length} = ${qShortestPct.toFixed(1)}% < 10%), dễ đoán loại trừ.`);
else pass(`Tỷ lệ đáp án ngắn nhất là đúng: ${qShortestCorrect}/${quizzes.length} (${qShortestPct.toFixed(1)}%) >= 10%`);

const repeatedTails = Object.entries(tailCounts).filter(([, c]) => c >= 2);
if (repeatedTails.length > 0) fail(`Phát hiện ${repeatedTails.length} đuôi độn "; …" lặp lại trong phương án sai.`);
else pass(`Không có đuôi độn "; …" lặp lại trong phương án trắc nghiệm.`);

const invalidQuizLesson = quizzes.filter(q => !q.lessonId || lessonPillarMap.get(q.lessonId) !== q.pillarId);
if (invalidQuizLesson.length > 0) fail(`${invalidQuizLesson.length}/${quizzes.length} câu trắc nghiệm thiếu hoặc sai lessonId theo pillarId.`);
else pass(`100% (${quizzes.length}/${quizzes.length}) câu trắc nghiệm đã gắn đúng lessonId theo trụ cột.`);

console.log('\n=== 3. KIỂM ĐỊNH 16 KỊCH BẢN MÔ PHỎNG 3 VÒNG (112 NÚT) ===');
const scenarios = JSON.parse(fs.readFileSync(path.join(CMS, 'scenarios.json'), 'utf8'));
const sDist = [0, 0, 0];
let sTotal = 0;
let sLongestBest = 0;
const shallowScenarios = [];
const unreachableNodes = [];
for (const sc of scenarios) {
  if ((sc.totalRounds || 0) < 3) shallowScenarios.push(sc.id);
  // Reachability BFS from startNodeId
  const visited = new Set();
  const queue = [sc.startNodeId];
  while (queue.length > 0) {
    const curr = queue.shift();
    if (visited.has(curr) || !sc.nodes[curr]) continue;
    visited.add(curr);
    for (const ch of (sc.nodes[curr].choices || [])) {
      if (ch.nextNodeId) queue.push(ch.nextNodeId);
    }
  }
  for (const nk of Object.keys(sc.nodes)) {
    if (!visited.has(nk)) unreachableNodes.push(`${sc.id}:${nk}`);
  }
  for (const node of Object.values(sc.nodes)) {
    const cs = node.choices || [];
    if (cs.length !== 3) continue;
    sTotal++;
    const maxScore = Math.max(...cs.map(c => c.score));
    const bestIdx = cs.findIndex(c => c.score === maxScore);
    sDist[bestIdx]++;
    const maxLen = Math.max(...cs.map(c => c.text.length));
    if (cs[bestIdx].text.length === maxLen) sLongestBest++;
  }
}
if (shallowScenarios.length > 0) fail(`${shallowScenarios.length} kịch bản chưa đủ 3 vòng: ${shallowScenarios.join(', ')}`);
else pass(`${scenarios.length}/${scenarios.length} kịch bản đạt chuẩn phân nhánh 3 vòng (${sTotal} nút).`);

if (unreachableNodes.length > 0) fail(`Phát hiện ${unreachableNodes.length} nút kịch bản không đi tới được: ${unreachableNodes.slice(0, 8).join(', ')}`);
else pass(`100% (${sTotal}/${sTotal}) nút kịch bản đều đi tới được từ điểm bắt đầu.`);

const sLongestPct = (sLongestBest / sTotal) * 100;
const sPcts = sDist.map(c => ((c / sTotal) * 100).toFixed(1) + '%');
const sBalanced = sDist.every(c => (c / sTotal) >= 0.25 && (c / sTotal) <= 0.42);
if (!sBalanced) fail(`Phân bố phương án tối ưu A/B/C lệch: ${sDist.join('/')} (${sPcts.join(', ')})`);
else pass(`Phân bố phương án tối ưu A/B/C cân bằng: ${sDist.join('/')} (${sPcts.join(', ')})`);

if (sLongestPct > 40) fail(`Thiên lệch độ dài kịch bản cao: ${sLongestBest}/${sTotal} (${sLongestPct.toFixed(1)}%) > 40%`);
else pass(`Tỷ lệ phương án dài nhất tối ưu: ${sLongestBest}/${sTotal} (${sLongestPct.toFixed(1)}%) <= 40%`);

console.log('\n=== 4. KIỂM ĐỊNH CHUỖI MARKDOWN & NHÃN CỐ ĐỊNH ===');
const cmsFiles = [
  ...manifest.pillarFiles.map(f => path.join(CMS, f)),
  path.join(CMS, 'scenarios.json'),
  path.join(CMS, 'quizzes.json'),
  path.join(CMS, 'ecosystem.json')
];
let rawBoldCount = 0;
for (const fp of cmsFiles) {
  const txt = fs.readFileSync(fp, 'utf8');
  const m = txt.match(/\*\*[^*]+\*\*/g);
  if (m) rawBoldCount += m.length;
}
if (rawBoldCount > 0) fail(`Còn sót ${rawBoldCount} chuỗi markdown "**...**" trong dữ liệu CMS.`);
else pass(`Không còn chuỗi markdown "**...**" sót lại trong dữ liệu CMS.`);

const indexPath = path.join(ROOT, 'index.html');
if (fs.existsSync(indexPath)) {
  const html = fs.readFileSync(indexPath, 'utf8');
  const stalePatterns = [
    { name: '"40 thẻ"', re: /40 thẻ/g },
    { name: '"(5 thẻ)"', re: /\(5 thẻ\)/g },
    { name: '"5/5 bài"', re: /5\/5 bài/g },
    { name: '"3 Bộ Cẩm nang"', re: /3 Bộ Cẩm nang/g },
    { name: '"V5.0"', re: /V5\.0/g },
    { name: '"56/56"', re: /56\/56/g }
  ];
  const foundStale = [];
  for (const p of stalePatterns) {
    if (p.re.test(html)) foundStale.push(p.name);
  }
  if (foundStale.length > 0) fail(`Phát hiện nhãn/con số cố định lỗi thời trong index.html: ${foundStale.join(', ')}`);
  else pass(`Không còn con số/nhãn cố định lỗi thời trong index.html.`);
}


console.log('\n=== 5. KIỂM ĐỊNH P2: 128 THẺ SRS (whenNotToUse) & 64 SƠ ĐỒ SVG ===');
const missingWhenNot = [];
const allDiagramTypes = new Set();
for (const rel of manifest.pillarFiles) {
  const doc = JSON.parse(fs.readFileSync(path.join(CMS, rel), 'utf8'));
  for (const l of doc.lessons) {
    if (!l.depth || !l.depth.whenNotToUse || String(l.depth.whenNotToUse).trim().length < 20) {
      missingWhenNot.push(l.id);
    }
    if (l.diagramType) allDiagramTypes.add(l.diagramType);
  }
}
if (missingWhenNot.length > 0) fail(`${missingWhenNot.length}/64 chuyên đề thiếu depth.whenNotToUse cho bộ 128 thẻ SRS.`);
else pass(`64/64 chuyên đề có đầy đủ depth.whenNotToUse (đủ 128 thẻ SRS Cốt lõi + Ngoại lệ).`);

const diagFile = path.join(ROOT, 'assets', 'js', 'diagrams.js');
if (!fs.existsSync(diagFile)) {
  fail('Thiếu tệp assets/js/diagrams.js.');
} else {
  const diagSrc = fs.readFileSync(diagFile, 'utf8');
  const missingDiags = [...allDiagramTypes].filter(dt => !diagSrc.includes(`case '${dt}':`) && !diagSrc.includes(`case "${dt}":`));
  if (missingDiags.length > 0) fail(`Thiếu ${missingDiags.length} sơ đồ SVG trong diagrams.js: ${missingDiags.join(', ')}`);
  else pass(`100% (${allDiagramTypes.size}/${allDiagramTypes.size}) sơ đồ diagramType đều có trong assets/js/diagrams.js.`);
}

console.log('\n=== KẾT QUẢ KIỂM ĐỊNH ===');
if (errors > 0) {
  console.error(`THẤT BẠI: Phát hiện ${errors} lỗi kiểm định CMS.`);
  process.exit(1);
} else {
  console.log('ĐẠT 100% TIÊU CHUẨN QA V6.6!');
}
