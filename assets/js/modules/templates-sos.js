// Cẩm Nang Kỹ Năng Sống v8.0.0 — Templates Quick-Fill & SOS Module
(function (global) {
  'use strict';

  function extractTemplateVars(body) {
    const seen = new Set();
    const vars = [];
    const re = /\[([^\[\]\n]{1,80})\]/g;
    let m;
    while ((m = re.exec(body || '')) !== null) {
      const key = m[1].trim();
      if (key && !seen.has(key)) {
        seen.add(key);
        vars.push(key);
        if (vars.length >= 12) break;
      }
    }
    return vars;
  }

  function applyTemplateVars(body, valuesMap) {
    let out = body || '';
    Object.entries(valuesMap || {}).forEach(([k, v]) => {
      const cleanVal = (v || '').trim();
      if (cleanVal) {
        out = out.split('[' + k + ']').join(cleanVal);
      }
    });
    return out;
  }

  function renderSosMarkup(sosData, escapeHtml) {
    if (!sosData) return '';
    const hotlineThemes = {
      rose: 'bg-rose-50 border-rose-200 text-rose-700',
      orange: 'bg-orange-50 border-orange-200 text-orange-700',
      blue: 'bg-blue-50 border-blue-200 text-blue-700',
      emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700'
    };
    const badgeThemes = {
      rose: 'bg-rose-100 text-rose-700',
      amber: 'bg-amber-100 text-amber-700',
      orange: 'bg-orange-100 text-orange-700',
      sky: 'bg-sky-100 text-sky-700',
      yellow: 'bg-yellow-100 text-amber-800'
    };
    const hotlinesHtml = (sosData.hotlines || []).map(h => `
      <a href="tel:${escapeHtml(String(h.number || '').replace(/[^0-9+*#]/g, ''))}" class="block rounded-2xl border p-4 text-center transition hover:shadow-sm ${hotlineThemes[h.theme] || hotlineThemes.rose}">
        <div class="text-2xl font-extrabold">${escapeHtml(h.number)}</div>
        <div class="text-xs font-bold mt-1">${escapeHtml(h.label)}</div>
        <div class="text-[11px] opacity-80">${escapeHtml(h.desc)}</div>
      </a>
    `).join('');

    const cardsHtml = (sosData.cards || []).map(c => {
      const tag = c.listType === 'ul' ? 'ul' : 'ol';
      const listCls = c.listType === 'ul' ? 'list-disc' : 'list-decimal';
      return `
        <div class="bg-white rounded-2xl border border-[#E8E2D5] p-5 space-y-3">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl ${badgeThemes[c.badgeTheme] || badgeThemes.rose} flex items-center justify-center font-extrabold shrink-0">${escapeHtml(c.badge)}</div>
            <div>
              <h3 class="font-bold text-tealDeep">${escapeHtml(c.title)}</h3>
              <p class="text-xs text-slate-500">${escapeHtml(c.subtitle)}</p>
            </div>
          </div>
          ${c.subhead ? `<div class="font-bold text-xs uppercase text-tealDeep">${escapeHtml(c.subhead)}</div>` : ''}
          <${tag} class="text-sm text-slate-700 space-y-1.5 ${listCls} pl-5">
            ${(c.items || []).map(it => `<li>${escapeHtml(it)}</li>`).join('')}
          </${tag}>
          ${c.warning ? `<div class="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-950 leading-relaxed">${escapeHtml(c.warning)}</div>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">${hotlinesHtml}</div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${cardsHtml}</div>
      ${sosData.disclaimer ? `
        <div class="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 leading-relaxed">
          <strong>Lưu ý y khoa:</strong> ${escapeHtml(sosData.disclaimer)}
        </div>
      ` : ''}
    `;
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.templatesSos = { extractTemplateVars, applyTemplateVars, renderSosMarkup };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.templatesSos;
  }
})(typeof window !== 'undefined' ? window : globalThis);
