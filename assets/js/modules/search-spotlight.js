// Cẩm Nang Kỹ Năng Sống v16.4.0 — Unified Search & Global Spotlight (Cmd/Ctrl+K) with Keyboard Nav, Highlighting & Recents
(function (global) {
  'use strict';

  const RECENTS_KEY = 'cam_nang_kns_recent_searches_v1';

  function loadRecents() {
    try {
      const arr = JSON.parse(localStorage.getItem(RECENTS_KEY) || '[]');
      return Array.isArray(arr) ? arr.filter(x => typeof x === 'string' && x.trim()).slice(0, 5) : [];
    } catch (e) { return []; }
  }

  function saveRecent(q) {
    const clean = String(q || '').trim().slice(0, 60);
    if (!clean) return;
    try {
      const cur = loadRecents().filter(x => x.toLowerCase() !== clean.toLowerCase());
      cur.unshift(clean);
      localStorage.setItem(RECENTS_KEY, JSON.stringify(cur.slice(0, 5)));
    } catch (e) {}
  }

  function foldViChar(ch) {
    return ch.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function highlightMatch(text, query, escapeHtml) {
    const raw = String(text || '');
    const qRaw = String(query || '').trim();
    if (!raw || !qRaw || qRaw.length < 2) return escapeHtml(raw);

    // Map each folded character back to its original UTF-16 span in `raw`
    let folded = '';
    const mapStart = [];
    const mapEnd = [];
    for (let i = 0; i < raw.length; i++) {
      const f = foldViChar(raw[i]);
      for (let k = 0; k < f.length; k++) {
        folded += f[k];
        mapStart.push(i);
        mapEnd.push(i + 1);
      }
    }

    const qFolded = foldViChar(qRaw).replace(/\s+/g, ' ').trim();
    if (!qFolded || qFolded.length < 2) return escapeHtml(raw);

    const terms = [qFolded];
    const tokens = qFolded.split(' ').filter(t => t.length >= 2);
    if (tokens.length > 1) {
      tokens.forEach(t => { if (!terms.includes(t)) terms.push(t); });
    }

    const ranges = [];
    terms.forEach(term => {
      let pos = 0;
      while (pos <= folded.length - term.length) {
        const idx = folded.indexOf(term, pos);
        if (idx === -1) break;
        const origStart = mapStart[idx];
        const origEnd = mapEnd[idx + term.length - 1];
        if (origStart !== undefined && origEnd !== undefined) {
          ranges.push([origStart, origEnd]);
        }
        pos = idx + term.length;
      }
    });

    if (!ranges.length) return escapeHtml(raw);

    // Merge overlapping or adjacent highlight intervals
    ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      const cur = ranges[i];
      if (cur[0] <= prev[1] || /^\s+$/.test(raw.slice(prev[1], cur[0]))) {
        if (cur[1] > prev[1]) prev[1] = cur[1];
      } else {
        merged.push(cur);
      }
    }

    let out = '';
    let cursor = 0;
    merged.forEach(([s, e]) => {
      if (s > cursor) out += escapeHtml(raw.slice(cursor, s));
      out += '<mark class="spotlight-mark">' + escapeHtml(raw.slice(s, e)) + '</mark>';
      cursor = e;
    });
    if (cursor < raw.length) out += escapeHtml(raw.slice(cursor));
    return out;
  }

  function initUnifiedSearch(opts) {
    const getData = opts && opts.getData;
    const escapeHtml = opts && opts.escapeHtml;
    const matchesViQuery = opts && opts.matchesViQuery;
    const scoreLessonMatch = opts && opts.scoreLessonMatch;
    const preloadScenarios = opts && opts.preloadScenarios;
    const onSelect = opts && opts.onSelect;
    const onIconsRefresh = opts && opts.onIconsRefresh;

    let activeIdx = -1;

    function syncActiveItem(containerEl) {
      if (!containerEl) return;
      const items = Array.from(containerEl.querySelectorAll('[data-qtype]'));
      items.forEach((el, i) => {
        const isAct = i === activeIdx;
        el.classList.toggle('spotlight-active', isAct);
        el.setAttribute('aria-selected', isAct ? 'true' : 'false');
        if (isAct && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function renderResults(val, containerEl, onPicked) {
      if (!containerEl || typeof getData !== 'function') return;
      activeIdx = -1;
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
        rows.push(`<button type="button" role="option" aria-selected="false" data-qtype="lesson" data-qid="${escapeHtml(m.id)}" class="w-full text-left px-4 py-2.5 min-h-[44px] hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-tealDeep truncate">${highlightMatch(m.title, val, escapeHtml)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sageLight text-tealDeep shrink-0">${escapeHtml(p ? p.shortName : 'Chuyên đề')}</span></button>`);
      });
      sitMatches.forEach(s => {
        rows.push(`<button type="button" role="option" aria-selected="false" data-qtype="sit" data-qid="${escapeHtml(s.id)}" class="w-full text-left px-4 py-2.5 min-h-[44px] hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-slate-800 truncate">${s.icon} ${highlightMatch(s.title, val, escapeHtml)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">Tình huống</span></button>`);
      });
      tplMatches.forEach(t => {
        rows.push(`<button type="button" role="option" aria-selected="false" data-qtype="tpl" data-qid="${t.idx}" class="w-full text-left px-4 py-2.5 min-h-[44px] hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-slate-800 truncate">${highlightMatch(t.title, val, escapeHtml)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 shrink-0">Mẫu văn bản</span></button>`);
      });
      scenMatches.forEach(sc => {
        rows.push(`<button type="button" role="option" aria-selected="false" data-qtype="scenario" data-qid="${escapeHtml(sc.id)}" class="w-full text-left px-4 py-2.5 min-h-[44px] hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-tealDeep truncate">${highlightMatch(sc.title, val, escapeHtml)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 shrink-0">Mô phỏng 3 vòng</span></button>`);
      });
      glossMatches.forEach(g => {
        rows.push(`<button type="button" role="option" aria-selected="false" data-qtype="gloss" data-qid="${escapeHtml(g.term)}" class="w-full text-left px-4 py-2.5 min-h-[44px] hover:bg-cream transition flex items-center justify-between gap-2"><span class="text-xs sm:text-sm font-bold text-slate-800 truncate">${highlightMatch(g.term, val, escapeHtml)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sand text-slate-700 shrink-0">Thuật ngữ</span></button>`);
      });

      if (rows.length === 0) {
        containerEl.innerHTML = '<div class="p-3 text-xs text-slate-500">Không tìm thấy chuyên đề, tình huống, mẫu biểu hay thuật ngữ khớp từ khóa.</div>';
        return;
      }
      containerEl.innerHTML = rows.join('');
      containerEl.querySelectorAll('[data-qtype]').forEach(b => b.addEventListener('click', () => {
        saveRecent(val);
        const qt = b.dataset.qtype;
        const qid = b.dataset.qid;
        if (typeof onPicked === 'function') onPicked();
        if (typeof onSelect === 'function') onSelect(qt, qid);
      }));
    }

    function renderIdleState(containerEl, inputEl, onPicked) {
      if (!containerEl) return;
      const recents = loadRecents();
      if (!recents.length) {
        containerEl.innerHTML = '<div class="p-3 text-xs text-slate-500 text-center">Nhập từ khóa (VD: lương, NVC, hợp đồng, CPR, burnout, BHTN...) · Dùng phím ↑ ↓ và Enter để chọn nhanh</div>';
        return;
      }
      containerEl.innerHTML = `
        <div class="p-2.5 space-y-2">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-1.5">Tìm kiếm gần đây</div>
          <div class="flex flex-wrap gap-1.5">
            ${recents.map(r => `<button type="button" data-recent-q="${escapeHtml(r)}" class="recent-q-chip px-3 py-1.5 min-h-[36px] rounded-xl bg-sand text-tealDeep text-xs font-bold hover:opacity-90">${escapeHtml(r)}</button>`).join('')}
          </div>
        </div>`;
      containerEl.querySelectorAll('.recent-q-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          const q = btn.dataset.recentQ || '';
          if (inputEl) { inputEl.value = q; inputEl.focus(); }
          renderResults(q, containerEl, onPicked);
        });
      });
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
      quickInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { quickDrop.classList.add('hidden'); return; }
        const items = quickDrop.querySelectorAll('[data-qtype]');
        if (!items.length) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = (activeIdx + 1) % items.length; syncActiveItem(quickDrop); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = (activeIdx - 1 + items.length) % items.length; syncActiveItem(quickDrop); }
        else if (e.key === 'Enter') { e.preventDefault(); (items[activeIdx >= 0 ? activeIdx : 0])?.click(); }
      });
    }

    const gsModal = document.getElementById('global-search-modal');
    const gsInput = document.getElementById('global-search-input');
    const gsResults = document.getElementById('global-search-results');

    const closeGlobalSearch = () => {
      activeIdx = -1;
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
      renderIdleState(gsResults, gsInput, closeGlobalSearch);
      if (typeof onIconsRefresh === 'function') onIconsRefresh();
    };

    document.getElementById('header-search-btn')?.addEventListener('click', openGlobalSearch);
    document.getElementById('global-search-close')?.addEventListener('click', closeGlobalSearch);
    if (gsModal) gsModal.addEventListener('click', (e) => { if (e.target === gsModal) closeGlobalSearch(); });
    if (gsInput && gsResults) {
      gsInput.addEventListener('input', () => {
        const val = gsInput.value.trim();
        if (!val) { renderIdleState(gsResults, gsInput, closeGlobalSearch); return; }
        renderResults(val, gsResults, closeGlobalSearch);
      });
      gsInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { e.preventDefault(); closeGlobalSearch(); return; }
        const items = gsResults.querySelectorAll('[data-qtype]');
        if (!items.length) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          activeIdx = (activeIdx + 1) % items.length;
          syncActiveItem(gsResults);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          activeIdx = (activeIdx - 1 + items.length) % items.length;
          syncActiveItem(gsResults);
        } else if (e.key === 'Enter' && gsInput.value.trim()) {
          e.preventDefault();
          (items[activeIdx >= 0 ? activeIdx : 0])?.click();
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
