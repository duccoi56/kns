// Cẩm Nang Kỹ Năng Sống v16.4.0 — Decision Trees Module
(function (global) {
  'use strict';

  function evaluateDecisionTree(tree, yesCount, ans, legal2026) {
    if (!tree) return { verdict: '', color: 'blue', msg: '' };
    if (typeof tree.evaluate === 'function') return tree.evaluate(yesCount, ans);
    const rules = Array.isArray(tree.rules) ? tree.rules : [];
    let matched = null;
    for (const r of rules) {
      const hasCond = Boolean(r.requireFalse || r.requireTrue || typeof r.minYes === 'number');
      if (hasCond) {
        const okFalse = !r.requireFalse || r.requireFalse.every(idx => ans[idx] === false);
        const okTrue = !r.requireTrue || r.requireTrue.every(idx => ans[idx] === true);
        const okMin = typeof r.minYes !== 'number' || yesCount >= r.minYes;
        if (okFalse && okTrue && okMin) { matched = r; break; }
      } else if (r.default) {
        matched = r; break;
      }
    }
    if (!matched) return { verdict: '', color: 'blue', msg: '' };
    let msg = matched.msg || '';
    if (matched.appendHotlines && legal2026 && Array.isArray(legal2026.mentalHealthHotlines) && legal2026.mentalHealthHotlines.length) {
      msg += ' Đường dây nóng hỗ trợ tại Việt Nam: ' + legal2026.mentalHealthHotlines.map(h => `${h.number} (${h.name})`).join(' · ') + '.';
    }
    return { verdict: matched.verdict, color: matched.color || 'blue', msg };
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.decisionTrees = { evaluateDecisionTree };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.decisionTrees;
  }
})(typeof window !== 'undefined' ? window : globalThis);
