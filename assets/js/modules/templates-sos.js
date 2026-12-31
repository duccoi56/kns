// Cẩm Nang Kỹ Năng Sống v16.4.0 — Templates Quick-Fill & SOS Medical Schematics Module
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

  function renderSosSchematic(cardId) {
    const ink = 'var(--svg-text, #14181F)';
    const muted = 'var(--svg-muted, #525B66)';
    const sig = '#B42318';
    const bg = 'var(--svg-bg, #F7F7F5)';
    const bdr = 'var(--border-default, #E2E2DC)';
    const wrap = (label, inner) => `<svg viewBox="0 0 280 64" class="w-full h-16 rounded-md border" style="background:${bg};border-color:${bdr}" role="img" aria-label="${label}">${inner}</svg>`;

    switch (cardId) {
      case 'stroke':
        return wrap('Sơ đồ F.A.S.T nhận diện đột quỵ', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <circle cx="36" cy="24" r="12"/><path d="M31 28 Q36 25 41 30" stroke="${sig}" stroke-width="2"/>
            <line x1="94" y1="22" x2="112" y2="22"/><line x1="94" y1="22" x2="110" y2="32" stroke="${sig}" stroke-width="2"/>
            <path d="M154 20 Q162 12 170 20 Q178 28 186 20" stroke="${sig}" stroke-width="1.8"/>
            <circle cx="238" cy="24" r="12" stroke="${sig}" stroke-width="1.8"/><path d="M238 17 V24 L243 27" stroke="${sig}" stroke-width="1.8"/>
          </g>
          <g font-size="9.5" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="36" y="52">F · Mặt</text><text x="103" y="52">A · Tay</text><text x="170" y="52">S · Nói</text><text x="238" y="52" fill="${sig}">T · Gọi 115</text>
          </g>`);
      case 'choking':
        return `<svg viewBox="0 0 280 82" class="w-full h-20 rounded-md border" style="background:${bg};border-color:${bdr}" role="img" aria-label="Sơ đồ sơ cứu hóc dị vật 5 vỗ lưng 5 ép bụng">
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="48" cy="16" r="6.5"/><path d="M48 22.5 L56 40"/>
            <path d="M28 22 L42 28 M37 23 L42 28 L36 30" stroke="${sig}" stroke-width="2"/>
            <line x1="118" y1="29" x2="152" y2="29" stroke="${muted}" stroke-dasharray="3 3"/><path d="M148 25 L154 29 L148 33" stroke="${muted}"/>
            <circle cx="206" cy="14" r="6.5"/><path d="M206 20.5 V40"/>
            <path d="M188 32 L203 28 M198 25 L203 28 L199 32" stroke="${sig}" stroke-width="2"/>
          </g>
          <g font-size="9" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="60" y="52">≥1 tuổi: 5 vỗ lưng</text><text x="206" y="52" fill="${sig}">5 ép bụng (Heimlich)</text>
            <text x="140" y="65" font-size="8" fill="${ink}">Trẻ &lt;1 tuổi: 5 vỗ lưng + 5 ấn ngực</text>
            <text x="140" y="76" font-size="8" fill="${ink}">bằng gốc 1 bàn tay (chuẩn AHA 2025)</text>
          </g></svg>`;
      case 'fire':
        return wrap('Sơ đồ thoát hiểm cúi thấp tránh khói', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <path d="M16 14 Q40 8 64 14 T112 14 T160 14 T208 14 T264 14" stroke="${muted}" stroke-dasharray="4 3"/>
            <line x1="16" y1="46" x2="264" y2="46" stroke="${ink}" stroke-opacity="0.3"/>
            <circle cx="72" cy="36" r="5"/><path d="M52 44 L67 39 L86 44"/>
            <path d="M104 38 H188 M182 33 L190 38 L182 43" stroke="${sig}" stroke-width="2"/>
            <rect x="218" y="18" width="26" height="28" rx="2" stroke="${sig}" stroke-width="1.8"/>
          </g>
          <g font-size="9.5" font-weight="700" fill="${muted}">
            <text x="20" y="58">Cúi thấp dưới tầng khói</text><text x="231" y="58" text-anchor="middle" fill="${sig}">Lối thoát</text>
          </g>`);
      case 'burn':
        return wrap('Sơ đồ sơ cứu bỏng nước mát 15-20 phút', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <path d="M26 16 H52 V24"/><path d="M46 28 Q44 36 46 42 M52 28 Q54 36 52 42 M58 28 Q56 36 58 42" stroke="#0F4C5C" stroke-width="1.8"/>
            <line x1="88" y1="32" x2="122" y2="32" stroke="${muted}" stroke-dasharray="3 3"/><path d="M118 28 L124 32 L118 36" stroke="${muted}"/>
            <rect x="142" y="20" width="44" height="22" rx="4"/><line x1="154" y1="20" x2="154" y2="42"/><line x1="174" y1="20" x2="174" y2="42"/>
            <circle cx="236" cy="30" r="11" stroke="${sig}" stroke-width="1.8"/><line x1="229" y1="23" x2="243" y2="37" stroke="${sig}" stroke-width="2"/>
          </g>
          <g font-size="9.5" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="52" y="58">Nước mát 15-20p</text><text x="164" y="58">Che phủ sạch</text><text x="236" y="58" fill="${sig}">Không bôi đá/kem</text>
          </g>`);
      case 'bleeding':
        return wrap('Sơ đồ cầm máu ép chặt trực tiếp', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <line x1="24" y1="40" x2="112" y2="40" stroke-width="2"/>
            <rect x="52" y="30" width="32" height="10" rx="2" fill="${sig}" fill-opacity="0.16" stroke="${sig}"/>
            <path d="M68 10 V26 M63 21 L68 26 L73 21" stroke="${sig}" stroke-width="2"/>
            <line x1="132" y1="32" x2="162" y2="32" stroke="${muted}" stroke-dasharray="3 3"/><path d="M158 28 L164 32 L158 36" stroke="${muted}"/>
            <path d="M188 42 L236 22" stroke-width="2"/><path d="M236 36 V16 M231 21 L236 16 L241 21" stroke="#0F4C5C" stroke-width="2"/>
          </g>
          <g font-size="9.5" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="68" y="58" fill="${sig}">Ép chặt gạc sạch</text><text x="214" y="58">Kê cao + Gọi 115</text>
          </g>`);
      case 'electric':
        return wrap('Sơ đồ sơ cứu điện giật ngắt nguồn trước', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <rect x="28" y="14" width="32" height="30" rx="3"/><line x1="44" y1="22" x2="44" y2="36" stroke="${sig}" stroke-width="2.4"/>
            <line x1="82" y1="30" x2="116" y2="30" stroke="${muted}" stroke-dasharray="3 3"/><path d="M112 26 L118 30 L112 34" stroke="${muted}"/>
            <line x1="136" y1="40" x2="176" y2="18" stroke="#0F4C5C" stroke-width="2.6"/>
            <circle cx="234" cy="28" r="11" stroke="${sig}" stroke-width="1.8"/><path d="M229 28 H239 M234 23 V33" stroke="${sig}" stroke-width="2"/>
          </g>
          <g font-size="9.5" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="44" y="58" fill="${sig}">1. Ngắt cầu dao</text><text x="156" y="58">2. Vật cách điện khô</text><text x="234" y="58">3. Kiểm tra thở</text>
          </g>`);
      default:
        return '';
    }
  }


  function renderSosMarkup(sosData, escapeHtml) {
    if (!sosData) return '';
    const hotlineThemes = {
      rose: 'bg-rose-50 border-rose-200 text-rose-700',
      orange: 'bg-orange-50 border-orange-200 text-orange-700',
      blue: 'bg-blue-50 border-blue-200 text-blue-700',
      emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700',
      amber: 'bg-amber-50 border-amber-200 text-amber-700',
      sky: 'bg-sky-50 border-blue-200 text-sky-700'
    };
    const badgeThemes = {
      rose: 'bg-rose-100 text-rose-700',
      amber: 'bg-amber-100 text-amber-700',
      orange: 'bg-orange-100 text-orange-700',
      sky: 'bg-sky-100 text-sky-700',
      yellow: 'bg-yellow-100 text-amber-800'
    };
    const hotlinesHtml = (sosData.hotlines || []).map(h => `
      <a href="tel:${escapeHtml(String(h.number || '').replace(/[^0-9+*#]/g, ''))}" class="block rounded-lg border p-4 text-center transition ${hotlineThemes[h.theme] || hotlineThemes.rose}">
        <div class="text-2xl font-extrabold">${escapeHtml(h.number)}</div>
        <div class="text-xs font-bold mt-1">${escapeHtml(h.label)}</div>
        <div class="text-[11px] opacity-80">${escapeHtml(h.desc)}</div>
      </a>
    `).join('');

    const cardsHtml = (sosData.cards || []).map(c => {
      const tag = c.listType === 'ul' ? 'ul' : 'ol';
      const listCls = c.listType === 'ul' ? 'list-disc' : 'list-decimal';
      const schematic = renderSosSchematic(c.id);
      return `
        <div data-sos-id="${escapeHtml(c.id || '')}" class="bg-white rounded-lg border border-[#E8E2D5] p-5 space-y-3">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-md ${badgeThemes[c.badgeTheme] || badgeThemes.rose} flex items-center justify-center font-extrabold shrink-0">${escapeHtml(c.badge)}</div>
            <div>
              <h3 class="font-bold text-tealDeep">${escapeHtml(c.title)}</h3>
              <p class="text-xs text-slate-500">${escapeHtml(c.subtitle)}</p>
            </div>
          </div>
          ${schematic}
          ${c.subhead ? `<div class="font-bold text-xs text-tealDeep">${escapeHtml(c.subhead)}</div>` : ''}
          <${tag} class="text-sm text-slate-700 space-y-1.5 ${listCls} pl-5">
            ${(c.items || []).map(it => `<li>${escapeHtml(it)}</li>`).join('')}
          </${tag}>
          ${c.warning ? `<div class="p-2.5 rounded-md bg-rose-50 border border-rose-200 text-xs text-rose-950 leading-relaxed">${escapeHtml(c.warning)}</div>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">${hotlinesHtml}</div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${cardsHtml}</div>
      ${sosData.disclaimer ? `
        <div class="rounded-lg bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 leading-relaxed">
          <strong>Lưu ý y khoa:</strong> ${escapeHtml(sosData.disclaimer)}
        </div>
      ` : ''}
    `;
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.templatesSos = { extractTemplateVars, applyTemplateVars, renderSosSchematic, renderSosMarkup };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.templatesSos;
  }
})(typeof window !== 'undefined' ? window : globalThis);
