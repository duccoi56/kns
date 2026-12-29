// Pillar Mastery & SM-2 Weak-Spot Insights Module — Cẩm Nang Kỹ Năng Sống v15.0.0
(function (global) {
  'use strict';

  function computePillarInsights(opts) {
    const pillars = Array.isArray(opts && opts.pillars) ? opts.pillars : [];
    const lessons = Array.isArray(opts && opts.lessons) ? opts.lessons : [];
    const state = (opts && opts.state) || {};
    const todayISO = (opts && opts.todayISO) || new Date().toISOString().slice(0, 10);

    const completedSet = new Set(Array.isArray(state.completedLessons) ? state.completedLessons : []);
    const flashStatus = state.flashStatus || {};
    const flashSchedule = state.flashSchedule || {};

    const rows = pillars.map(p => {
      const pLessons = lessons.filter(l => l.pillarId === p.id);
      const totalLessons = pLessons.length || 1;
      const doneLessons = pLessons.filter(l => completedSet.has(l.id)).length;
      const lessonPct = Math.round((doneLessons / totalLessons) * 100);

      let totalCards = 0;
      let knownCards = 0;
      let dueCards = 0;
      pLessons.forEach(l => {
        const cardIds = [l.id, `${l.id}::apply`, `${l.id}::limit`];
        cardIds.forEach(cid => {
          totalCards += 1;
          if (flashStatus[cid] === 'known') knownCards += 1;
          const sched = flashSchedule[cid];
          if (sched && sched.due && sched.due <= todayISO) dueCards += 1;
        });
      });

      const srsPct = totalCards ? Math.round((knownCards / totalCards) * 100) : 0;
      const combinedScore = Math.round(lessonPct * 0.6 + srsPct * 0.4);
      return {
        id: p.id,
        short: p.short || p.name || p.id,
        name: p.name || p.short || p.id,
        color: p.color || '#1A6B7C',
        doneLessons,
        totalLessons: pLessons.length,
        lessonPct,
        knownCards,
        totalCards,
        dueCards,
        srsPct,
        combinedScore
      };
    });

    const totalDue = rows.reduce((acc, r) => acc + r.dueCards, 0);
    // Weakest pillar: prioritize highest dueCards if any, otherwise lowest combinedScore
    let focusPillar = null;
    if (rows.length) {
      focusPillar = rows.slice().sort((a, b) => {
        if (b.dueCards !== a.dueCards) return b.dueCards - a.dueCards;
        return a.combinedScore - b.combinedScore;
      })[0];
    }

    return { rows, totalDue, focusPillar };
  }

  function renderPillarInsights(containerEl, opts) {
    if (!containerEl) return;
    const escapeHtml = (opts && opts.escapeHtml) || (s => String(s || ''));
    const data = computePillarInsights(opts);
    const { rows, totalDue, focusPillar } = data;

    if (!rows.length) {
      containerEl.innerHTML = '';
      return;
    }

    const focusBanner = focusPillar ? `
      <div class="p-3.5 rounded-xl bg-cream border border-[#E8E2D5] flex flex-wrap items-center justify-between gap-2.5">
        <div class="space-y-0.5">
          <div class="text-[11px] font-bold uppercase tracking-wider text-terracotta">Gợi ý ưu tiên hôm nay</div>
          <div class="text-xs sm:text-sm font-bold text-tealDeep">
            Trụ cột cần củng cố: ${escapeHtml(focusPillar.name)}
            <span class="font-normal text-slate-500">(${focusPillar.doneLessons}/${focusPillar.totalLessons} bài · ${focusPillar.dueCards} thẻ đến hạn)</span>
          </div>
        </div>
        <button type="button" data-insight-pillar="${escapeHtml(focusPillar.id)}" class="v12-btn-44 px-3.5 py-2 rounded-xl bg-tealDeep text-white text-xs font-bold hover:bg-tealMid transition shrink-0">
          Ôn trụ cột này
        </button>
      </div>` : '';

    const barsHtml = rows.map(r => `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-xs gap-2">
          <span class="font-semibold text-slate-700 truncate">${escapeHtml(r.short)}</span>
          <span class="text-[11px] text-slate-500 shrink-0">
            ${r.doneLessons}/${r.totalLessons} bài · SRS ${r.srsPct}%${r.dueCards > 0 ? ` · <strong class="text-terracotta">${r.dueCards} đến hạn</strong>` : ''}
          </span>
        </div>
        <div class="w-full h-2 rounded-full bg-sand overflow-hidden">
          <div class="h-full rounded-full transition-all duration-300" style="width:${Math.max(2, r.combinedScore)}%;background-color:${escapeHtml(r.color)};"></div>
        </div>
      </div>`).join('');

    containerEl.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 class="font-bold text-tealDeep text-base sm:text-lg">Phân tích Năng lực &amp; Ôn bù SM-2</h3>
          <p class="text-xs text-slate-500">Tổng hợp hoàn thành chuyên đề (60%) và độ nhớ thẻ SRS (40%) trên 8 trụ cột.</p>
        </div>
        <span class="text-xs font-bold px-2.5 py-1 rounded-full ${totalDue > 0 ? 'bg-terracotta/15 text-terracotta' : 'bg-sageLight text-tealDeep'}">
          ${totalDue > 0 ? `${totalDue} thẻ đến hạn ôn` : 'Đã ôn sạch thẻ hôm nay'}
        </span>
      </div>
      ${focusBanner}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mt-4">
        ${barsHtml}
      </div>`;

    const btn = containerEl.querySelector('[data-insight-pillar]');
    if (btn && opts && typeof opts.onSelectPillar === 'function') {
      btn.addEventListener('click', () => opts.onSelectPillar(btn.dataset.insightPillar));
    }
  }

  global.KNS_PROGRESS_INSIGHTS = {
    computePillarInsights,
    renderPillarInsights
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNS_PROGRESS_INSIGHTS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
