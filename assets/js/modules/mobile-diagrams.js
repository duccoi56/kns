// Cẩm Nang Kỹ Năng Sống v8.0.0 — Mobile-First Diagram Cards & Touch Zoom Module
(function (global) {
  'use strict';

  function buildMobileDiagramCardsHtml(lesson, escapeHtml) {
    const steps = Array.isArray(lesson && lesson.steps) ? lesson.steps : [];
    if (!steps.length) return '';
    return `
      <div class="mobile-diagram-cards space-y-2">
        ${steps.map((s, idx) => `
          <div class="flex items-start gap-2.5 p-3 rounded-xl bg-cream border border-[#E8E2D5]">
            <span class="w-6 h-6 rounded-full bg-tealDeep text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-extrabold text-tealDeep leading-snug">${escapeHtml(s.title)}</div>
              <div class="text-[11px] text-slate-600 mt-0.5 leading-relaxed">${escapeHtml(s.desc)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function bindLightboxTouchGestures(viewportEl, getZoom, setZoom) {
    if (!viewportEl || viewportEl.dataset.touchBound === '1') return;
    viewportEl.dataset.touchBound = '1';

    let lastTapTime = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = 150;

    viewportEl.addEventListener('touchend', (e) => {
      if (e.touches.length === 0 && e.changedTouches.length === 1) {
        const now = Date.now();
        if (now - lastTapTime < 280) {
          const cur = getZoom();
          setZoom(cur >= 165 ? 100 : 200);
          lastTapTime = 0;
        } else {
          lastTapTime = now;
        }
      }
      if (e.touches.length < 2) pinchStartDist = 0;
    }, { passive: true });

    viewportEl.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartZoom = getZoom();
      }
    }, { passive: true });

    viewportEl.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && pinchStartDist > 10) {
        if (e.cancelable) e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const scale = dist / pinchStartDist;
        setZoom(pinchStartZoom * scale);
      }
    }, { passive: false });
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.mobileDiagrams = {
    buildMobileDiagramCardsHtml,
    bindLightboxTouchGestures
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.mobileDiagrams;
  }
})(typeof window !== 'undefined' ? window : globalThis);
