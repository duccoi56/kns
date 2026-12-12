// Cẩm Nang Kỹ Năng Sống v11.0.0 — Unified Search & Global Spotlight (Cmd/Ctrl+K) Module
(function (global) {
  'use strict';

  function initUnifiedSearch(opts) {
    const getData = opts && opts.getData;
    const escapeHtml = opts && opts.escapeHtml;
    const matchesViQuery = opts && opts.matchesViQuery;
    const scoreLessonMatch = opts && opts.scoreLessonMatch;
    const preloadScenarios = opts && opts.preloadScenarios;
    const onSelect = opts && opts.onSelect;
    const onIconsRefresh = opts && opts.onIconsRefresh;

    function renderResults(val, containerEl, onPicked) {
      if (!containerEl || typeof getData !== 'function') return;
      const data = getData();
      const lessons = data.lessons || [];
      const pillars = data.pillars || [];
      const situations = data.situations || [];
      const templates = data.templates || [];
      const glossary = data.glossary || [];
      const scenarios = data.scenarios || [];

      const lessonMatches = lessons
        .filter(l => matchesViQuery(l.title + ' ' + l.summary + ' ' + (l.flashQ || '') + ' ' + (l.mechanism || '') + ' ' + (l.searchText || ''), val))
        .sort((a, b) => scoreLessonMatch(b, val) - scoreLessonMatch(a, val))
        .slice(0, 5);
      const sitMatches = situations
        .filter(s => matchesViQuery(s.title + ' ' + s.desc, val))
        .slice(0, 2);
      const tplMatches = templates
        .map((t, idx) => ({ ...t, idx }))
        .filter(t => matchesViQuery(t.title + ' ' + t.tag + ' ' + t.body, val))
        .slice(0, 2);
      const glossMatches = glossary
        .filter(g => matchesViQuery(g.term + ' ' + g.cat + ' ' + g.def, val))
        .slice(0, 2);
      const scenMatches = scenarios
        .filter(sc => matchesViQuery(sc.title + ' ' + sc.tag, val))
        .slice(0, 3);

      const rows = [];
      lessonMatches.forEach(m => {
        const p = pillars.find(x => x.id === m.pillarId);
        rows.push(`<button type="button" data-qtype="lesson" data-qid="${escapeHtml(m.id)}" class="w-full text-left px-4 py-2.5 hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-tealDeep truncate">${escapeHtml(m.title)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sageLight text-tealDeep shrink-0">${escapeHtml(p ? p.shortName : 'Chuyên đề')}</span></button>`);
      });
      sitMatches.forEach(s => {
        rows.push(`<button type="button" data-qtype="sit" data-qid="${escapeHtml(s.id)}" class="w-full text-left px-4 py-2.5 hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-slate-800 truncate">${s.icon} ${escapeHtml(s.title)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">Tình huống</span></button>`);
      });
      tplMatches.forEach(t => {
        rows.push(`<button type="button" data-qtype="tpl" data-qid="${t.idx}" class="w-full text-left px-4 py-2.5 hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-slate-800 truncate">${escapeHtml(t.title)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 shrink-0">Mẫu văn bản</span></button>`);
      });
      scenMatches.forEach(sc => {
        rows.push(`<button type="button" data-qtype="scenario" data-qid="${escapeHtml(sc.id)}" class="w-full text-left px-4 py-2.5 hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-tealDeep truncate">${escapeHtml(sc.title)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 shrink-0">Mô phỏng 3 vòng</span></button>`);
      });
      glossMatches.forEach(g => {
        rows.push(`<button type="button" data-qtype="gloss" data-qid="${escapeHtml(g.term)}" class="w-full text-left px-4 py-2.5 hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-slate-800 truncate">${escapeHtml(g.term)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sand text-slate-700 shrink-0">Thuật ngữ</span></button>`);
      });

      if (rows.length === 0) {
        containerEl.innerHTML = '<div class="p-3 text-xs text-slate-500">Không tìm thấy chuyên đề, tình huống, mẫu biểu hay thuật ngữ khớp từ khóa.</div>';
        return;
      }
      containerEl.innerHTML = rows.join('');
      containerEl.querySelectorAll('[data-qtype]').forEach(b => b.addEventListener('click', () => {
        const qt = b.dataset.qtype;
        const qid = b.dataset.qid;
        if (typeof onPicked === 'function') onPicked();
        if (typeof onSelect === 'function') onSelect(qt, qid);
      }));
    }

    const quickInput = document.getElementById('home-quick-search');
    const quickDrop = document.getElementById('home-search-dropdown');
    if (quickInput && quickDrop) {
      const preloadForQuick = () => {
        if (typeof preloadScenarios !== 'function') return;
        preloadScenarios(() => {
          const curVal = quickInput.value.trim();
          if (curVal && !quickDrop.classList.contains('hidden')) {
            renderResults(curVal, quickDrop, () => { quickDrop.classList.add('hidden'); quickInput.value = ''; });
          }
        });
      };
      quickInput.addEventListener('focus', preloadForQuick);
      quickInput.addEventListener('input', () => {
        const val = quickInput.value.trim();
        if (!val) { quickDrop.classList.add('hidden'); return; }
        preloadForQuick();
        renderResults(val, quickDrop, () => { quickDrop.classList.add('hidden'); quickInput.value = ''; });
        quickDrop.classList.remove('hidden');
      });
    }

    const gsModal = document.getElementById('global-search-modal');
    const gsInput = document.getElementById('global-search-input');
    const gsResults = document.getElementById('global-search-results');
    const placeholderHtml = '<div class="p-3 text-xs text-slate-500 text-center">Nhập từ khóa (VD: lương, NVC, hợp đồng, CPR, burnout, BHTN...)</div>';

    const closeGlobalSearch = () => {
      if (gsModal) gsModal.classList.add('hidden');
    };
    const openGlobalSearch = () => {
      if (!gsModal) return;
      if (typeof preloadScenarios === 'function') {
        preloadScenarios(() => {
          if (gsModal && !gsModal.classList.contains('hidden') && gsInput && gsResults && gsInput.value.trim()) {
            renderResults(gsInput.value.trim(), gsResults, closeGlobalSearch);
          }
        });
      }
      gsModal.classList.remove('hidden');
      if (gsInput) { gsInput.value = ''; setTimeout(() => gsInput.focus(), 40); }
      if (gsResults) gsResults.innerHTML = placeholderHtml;
      if (typeof onIconsRefresh === 'function') onIconsRefresh();
    };

    document.getElementById('header-search-btn')?.addEventListener('click', openGlobalSearch);
    document.getElementById('global-search-close')?.addEventListener('click', closeGlobalSearch);
    if (gsModal) gsModal.addEventListener('click', (e) => { if (e.target === gsModal) closeGlobalSearch(); });
    if (gsInput && gsResults) {
      gsInput.addEventListener('input', () => {
        const val = gsInput.value.trim();
        if (!val) { gsResults.innerHTML = placeholderHtml; return; }
        renderResults(val, gsResults, closeGlobalSearch);
      });
      gsInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && gsInput.value.trim()) {
          const first = gsResults.querySelector('[data-qtype]');
          if (first) first.click();
        }
      });
    }

    return { openGlobalSearch, closeGlobalSearch, renderResults };
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.searchSpotlight = { initUnifiedSearch };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.searchSpotlight;
  }
})(typeof window !== 'undefined' ? window : globalThis);
