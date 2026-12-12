// Cẩm Nang Kỹ Năng Sống v12.0.0 — Interactive Scenarios Engine (Shuffled Choices + Consequence Meters + Debrief)
(function (global) {
  'use strict';

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getShuffledOrder(length, seedKey) {
    const arr = Array.from({ length }, (_, i) => i);
    let s = hashSeed(String(seedKey || 'kns'));
    for (let i = arr.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function computeScenarioMeters(history, currentChoice) {
    let eff = 50, rel = 50, safe = 50;
    let lastDelta = null;
    const applyOne = (item) => {
      const m = (item && item.metrics) || { eff: item.score || 5, rel: item.score || 5, safe: item.score || 5 };
      const dEff = Math.round(((m.eff ?? 5) - 5) * 4);
      const dRel = Math.round(((m.rel ?? 5) - 5) * 4);
      const dSafe = Math.round(((m.safe ?? 5) - 5) * 4);
      eff = Math.max(0, Math.min(100, eff + dEff));
      rel = Math.max(0, Math.min(100, rel + dRel));
      safe = Math.max(0, Math.min(100, safe + dSafe));
      lastDelta = { eff: dEff, rel: dRel, safe: dSafe };
    };
    (history || []).forEach(applyOne);
    if (currentChoice) applyOne(currentChoice);
    return { eff, rel, safe, lastDelta: currentChoice ? lastDelta : null };
  }

  function formatDeltaPill(val) {
    if (val === null || val === undefined || val === 0) return '';
    const cls = val > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800';
    return `<span class="sc-delta-pill px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${cls}">${val > 0 ? '+' + val : val}</span>`;
  }

  function meterBarColor(val) {
    if (val >= 70) return '#059669';
    if (val >= 45) return '#D97706';
    return '#E11D48';
  }

  function buildConsequenceHudHtml(meters) {
    const items = [
      { key: 'eff', label: 'Hiệu quả', val: meters.eff, delta: meters.lastDelta ? meters.lastDelta.eff : null },
      { key: 'rel', label: 'Quan hệ', val: meters.rel, delta: meters.lastDelta ? meters.lastDelta.rel : null },
      { key: 'safe', label: 'An toàn / Ranh giới', val: meters.safe, delta: meters.lastDelta ? meters.lastDelta.safe : null }
    ];
    return `
      <div class="rounded-2xl bg-white border border-[#E8E2D5] p-3.5 space-y-2">
        <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
          <span class="uppercase tracking-wider text-tealDeep">Chỉ số hệ quả trực tiếp</span>
          <span>Thang 0–100</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          ${items.map(it => `
            <div class="space-y-1">
              <div class="flex items-center justify-between text-xs font-bold">
                <span class="text-slate-700">${it.label}</span>
                <span class="flex items-center gap-1 text-tealDeep">${it.val}% ${formatDeltaPill(it.delta)}</span>
              </div>
              <div class="sc-meter-bar w-full h-2 bg-sand rounded-full overflow-hidden">
                <div class="sc-meter-fill h-full rounded-full transition-all duration-300" style="width:${it.val}%; background:${meterBarColor(it.val)}"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function buildDebriefHtml(sc, prog, chosen, meters, totalScore, maxScore, escapeHtml) {
    const fullPath = [...(prog.history || []), {
      roundLabel: (sc.nodes[prog.currentNodeId] && sc.nodes[prog.currentNodeId].roundLabel) || `Vòng ${(prog.history || []).length + 1}`,
      choiceText: chosen.text,
      score: chosen.score
    }];
    const pct = Math.round((totalScore / maxScore) * 100);
    const rank = pct >= 85
      ? { badge: '🏆 Phản xạ Xuất sắc', cls: 'bg-emerald-100 text-emerald-900' }
      : (pct >= 65
        ? { badge: '👍 Xử lý Khá vững', cls: 'bg-amber-100 text-amber-900' }
        : { badge: '🧭 Cần rèn thêm ranh giới & bình tĩnh', cls: 'bg-rose-100 text-rose-900' });

    const axes = [
      { label: 'Hiệu quả xử lý', val: meters.eff },
      { label: 'Quan hệ & Uy tín', val: meters.rel },
      { label: 'An toàn & Ranh giới', val: meters.safe }
    ].sort((a, b) => a.val - b.val);
    const weakest = axes[0];

    return `
      <div class="rounded-2xl bg-white/90 border border-[#E8E2D5] p-3.5 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold px-2.5 py-1 rounded-full ${rank.cls}">${rank.badge}</span>
          <span class="text-xs font-bold text-slate-600">Cần củng cố: <strong class="text-terracotta">${escapeHtml(weakest.label)} (${weakest.val}%)</strong></span>
        </div>
        ${sc.frameworkHint ? `
          <div class="text-xs bg-sageLight/70 border border-sage/30 rounded-xl px-3 py-2 text-tealDeep">
            <strong>💡 Khung tư duy ẩn sau kịch bản:</strong> ${escapeHtml(sc.frameworkHint)}
          </div>
        ` : ''}
        <div class="space-y-1.5">
          <div class="text-[11px] font-bold uppercase tracking-wider text-tealDeep">Tóm tắt điểm ngoặt qua ${fullPath.length} vòng</div>
          ${fullPath.map((step, i) => `
            <div class="flex items-start justify-between gap-2 text-xs bg-cream rounded-xl px-3 py-2 border border-[#E8E2D5]">
              <div class="min-w-0 flex-1">
                <span class="font-extrabold text-tealDeep">Vòng ${i + 1}:</span>
                <span class="text-slate-700">${escapeHtml(step.choiceText || ('Lựa chọn ' + (i + 1)))}</span>
              </div>
              <span class="shrink-0 font-extrabold px-2 py-0.5 rounded-full ${step.score >= 8 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${step.score}/10</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.scenarios = {
    getShuffledOrder,
    computeScenarioMeters,
    buildConsequenceHudHtml,
    buildDebriefHtml
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.scenarios;
  }
})(typeof window !== 'undefined' ? window : globalThis);
