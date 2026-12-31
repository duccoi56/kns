// Cẩm Nang Kỹ Năng Sống v16.4.0 — v12 Enhancements Module
// Includes: Lazy Script Loader, SM-2 Light SRS Scheduler, Flashcard Touch Swipe, Offer A vs B Comparator, Formula Card PNG Exporter
(function (global) {
  'use strict';

  // 1. Deduplicated Lazy Script Loader (shaves ~291KB render-blocking JS from initial paint)
  const _scriptPromises = {};
  function loadScriptOnce(src) {
    if (_scriptPromises[src]) return _scriptPromises[src];
    _scriptPromises[src] = new Promise((resolve, reject) => {
      if (typeof document === 'undefined') { resolve(); return; }
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing && existing.dataset.loaded === '1') { resolve(); return; }
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => { s.dataset.loaded = '1'; resolve(); };
      s.onerror = (err) => { delete _scriptPromises[src]; reject(err); };
      document.head.appendChild(s);
    });
    return _scriptPromises[src];
  }

  // 2. SM-2 Light Adaptive SRS Scheduler (4 qualities: 0=Quên, 1=Khó, 2=Tốt, 3=Dễ)
  function scheduleSM2(prevSchedule, quality, addDaysFn) {
    const prev = prevSchedule && typeof prevSchedule === 'object' ? prevSchedule : {};
    let ef = Number(prev.ef);
    if (!Number.isFinite(ef) || ef < 1.3) ef = 2.5;
    let reps = Math.max(0, Number(prev.reps || prev.step || 0));
    let interval = Math.max(1, Number(prev.interval || 1));

    if (quality <= 0) {
      // Quên (Again)
      reps = 0;
      interval = 1;
      ef = Math.max(1.3, ef - 0.2);
    } else if (quality === 1) {
      // Khó (Hard)
      reps = Math.max(1, reps);
      interval = reps <= 1 ? 1 : Math.max(2, Math.round(interval * 1.2));
      ef = Math.max(1.3, ef - 0.15);
    } else if (quality === 2) {
      // Tốt (Good)
      if (reps === 0) interval = 1;
      else if (reps === 1) interval = 3;
      else if (reps === 2) interval = 7;
      else interval = Math.min(90, Math.round(interval * ef));
      reps += 1;
    } else {
      // Dễ (Easy)
      if (reps === 0) interval = 4;
      else if (reps === 1) interval = 7;
      else interval = Math.min(120, Math.round(interval * ef * 1.3));
      reps += 1;
      ef = Math.min(2.8, ef + 0.15);
    }

    const nextDate = typeof addDaysFn === 'function' ? addDaysFn(interval) : '';
    return {
      step: Math.min(3, reps),
      reps,
      interval,
      ef: Math.round(ef * 100) / 100,
      nextDate,
      status: quality <= 0 ? 'review' : 'known'
    };
  }

  function previewSM2Intervals(prevSchedule) {
    return [0, 1, 2, 3].map(q => scheduleSM2(prevSchedule, q, null).interval);
  }

  // 3. Flashcard Touch Swipe Controller (Right = Good/Known, Left = Again/Review)
  function initFlashcardSwipe(opts) {
    const sceneEl = opts && opts.sceneEl;
    const cardEl = opts && opts.cardEl;
    const onSwipeLeft = opts && opts.onSwipeLeft;
    const onSwipeRight = opts && opts.onSwipeRight;
    if (!sceneEl || !cardEl) return null;

    let stampRight = sceneEl.querySelector('.fc-swipe-stamp.is-right');
    let stampLeft = sceneEl.querySelector('.fc-swipe-stamp.is-left');
    if (!stampRight) {
      stampRight = document.createElement('div');
      stampRight.className = 'fc-swipe-stamp is-right';
      stampRight.textContent = '✓ Đã nhớ';
      sceneEl.appendChild(stampRight);
    }
    if (!stampLeft) {
      stampLeft = document.createElement('div');
      stampLeft.className = 'fc-swipe-stamp is-left';
      stampLeft.textContent = '↻ Cần ôn lại';
      sceneEl.appendChild(stampLeft);
    }

    let startX = 0, startY = 0, dx = 0, dragging = false, swipedRecently = false;

    sceneEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      dx = 0;
      dragging = false;
    }, { passive: true });

    sceneEl.addEventListener('touchmove', (e) => {
      if (e.touches.length !== 1) return;
      const curDx = e.touches[0].clientX - startX;
      const curDy = e.touches[0].clientY - startY;
      if (!dragging) {
        if (Math.abs(curDx) > 14 && Math.abs(curDx) > Math.abs(curDy) * 1.25) {
          dragging = true;
          sceneEl.style.transition = 'none';
        } else {
          return;
        }
      }
      if (dragging) {
        if (e.cancelable) e.preventDefault();
        dx = Math.max(-180, Math.min(180, curDx));
        const rot = dx * 0.045;
        sceneEl.style.transform = `translate3d(${Math.round(dx)}px, 0, 0) rotate(${rot.toFixed(1)}deg)`;
        const ratio = Math.min(1, Math.abs(dx) / 75);
        stampRight.style.opacity = dx > 16 ? String(ratio) : '0';
        stampLeft.style.opacity = dx < -16 ? String(ratio) : '0';
      }
    }, { passive: false });

    const resetVisual = () => {
      sceneEl.style.transition = 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)';
      sceneEl.style.transform = '';
      stampRight.style.opacity = '0';
      stampLeft.style.opacity = '0';
      setTimeout(() => { sceneEl.style.transition = ''; }, 230);
    };

    sceneEl.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      if (dx >= 75) {
        swipedRecently = true;
        setTimeout(() => { swipedRecently = false; }, 260);
        resetVisual();
        if (typeof onSwipeRight === 'function') onSwipeRight();
      } else if (dx <= -75) {
        swipedRecently = true;
        setTimeout(() => { swipedRecently = false; }, 260);
        resetVisual();
        if (typeof onSwipeLeft === 'function') onSwipeLeft();
      } else {
        resetVisual();
      }
    }, { passive: true });

    sceneEl.addEventListener('touchcancel', () => { dragging = false; resetVisual(); }, { passive: true });

    return {
      wasJustSwiped: () => swipedRecently
    };
  }

  // 4. Offer A vs Offer B Annual Comparator (Gross/Net 2026)
  function calcOfferComparison(calcFromGrossFn, legalCfg, offerA, offerB) {
    if (typeof calcFromGrossFn !== 'function') return null;
    const evalOne = (o) => {
      const gross = Math.max(0, Number(o.gross) || 0);
      const bonusMonths = Math.max(12, Math.min(24, Number(o.months) || 12));
      const deps = Math.max(0, Number(o.deps) || 0);
      const regionMin = Number(o.regionMin) || (window.LifeSkillsCalc?.getDefaultRegionMin?.() || 5310000);
      const insMode = o.insMode || 'full';
      const customBase = Number(o.customInsBase) || 8000000;
      const exempt = Number(o.exemptAllowance) || 0;
      const monthly = calcFromGrossFn(legalCfg, gross, deps, insMode, regionMin, customBase, exempt);
      const extraBonusGross = Math.max(0, bonusMonths - 12) * gross;
      // Bonus does NOT add BHXH/BHYT/BHTN: compute marginal PIT delta directly on taxable income
      const calcPitOnly = (taxableInc) => {
        const brackets = (legalCfg && Array.isArray(legalCfg.pitBrackets)) ? legalCfg.pitBrackets : [];
        const t = Math.max(0, taxableInc);
        for (const br of brackets) {
          if (br.upTo === null || t <= br.upTo) return Math.max(0, t * br.rate - br.quickSub);
        }
        return 0;
      };
      const bonusTaxEstimate = extraBonusGross > 0
        ? Math.max(0, calcPitOnly(monthly.taxable + extraBonusGross / 12) - monthly.pit) * 12
        : 0;
      const annualNet = Math.round(monthly.net * 12 + Math.max(0, extraBonusGross - bonusTaxEstimate));
      const annualIns = Math.round((monthly.bhxh + monthly.bhyt + monthly.bhtn) * 12);
      const annualPit = Math.round(monthly.pit * 12 + bonusTaxEstimate);
      return { monthlyNet: Math.round(monthly.net), annualNet, annualIns, annualPit, bonusMonths, gross };
    };
    const a = evalOne(offerA);
    const b = evalOne(offerB);
    return {
      a,
      b,
      diffMonthlyNet: b.monthlyNet - a.monthlyNet,
      diffAnnualNet: b.annualNet - a.annualNet,
      diffAnnualIns: b.annualIns - a.annualIns
    };
  }

  // 5. Offline Formula Card PNG Exporter (1080x1350 Editorial Pocket Card)
  function wrapCanvasText(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let current = '';
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  async function exportFormulaCardPng(opts) {
    const title = (opts && opts.title) || 'Chuyên đề Kỹ năng Sống';
    const pillarName = (opts && opts.pillarName) || 'Kỹ năng Sống';
    const formula = (opts && opts.formula) || '';
    const microAction = (opts && opts.microAction) || '';
    const filename = (opts && opts.filename) || 'the-cong-thuc-kns.png';

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');

    // Warm cream background + subtle top header band
    ctx.fillStyle = '#FAF7F0';
    ctx.fillRect(0, 0, 1080, 1350);

    // Top teal decorative ribbon
    ctx.fillStyle = '#114B5F';
    ctx.fillRect(0, 0, 1080, 18);

    // Brand Kicker
    ctx.fillStyle = '#E8F1EC';
    drawRoundedRect(ctx, 72, 76, 360, 56, 28);
    ctx.fill();
    ctx.fillStyle = '#114B5F';
    ctx.font = '700 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(`★  ${pillarName.toUpperCase()}`, 104, 113);

    // Title
    ctx.fillStyle = '#114B5F';
    ctx.font = '800 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const titleLines = wrapCanvasText(ctx, title, 936).slice(0, 3);
    let y = 212;
    titleLines.forEach(line => {
      ctx.fillText(line, 72, y);
      y += 68;
    });

    // Main Formula Card
    y += 28;
    const cardTop = y;
    ctx.font = '600 36px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const formulaLines = wrapCanvasText(ctx, formula || 'Áp dụng công thức cốt lõi ngay trong 10 phút hôm nay.', 856).slice(0, 10);
    const cardHeight = Math.max(360, 130 + formulaLines.length * 54);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E8E2D5';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 72, cardTop, 936, cardHeight, 36);
    ctx.fill();
    ctx.stroke();

    // Accent bar inside card
    ctx.fillStyle = '#D96B43';
    drawRoundedRect(ctx, 112, cardTop + 44, 10, 40, 5);
    ctx.fill();
    ctx.fillStyle = '#D96B43';
    ctx.font = '800 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('CÔNG THỨC BỎ TÚI', 138, cardTop + 74);

    ctx.fillStyle = '#1E293B';
    ctx.font = '600 36px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    let fy = cardTop + 146;
    formulaLines.forEach(line => {
      ctx.fillText(line, 112, fy);
      fy += 54;
    });

    // Micro-action box
    if (microAction) {
      const mTop = Math.min(1010, cardTop + cardHeight + 36);
      ctx.fillStyle = '#E8F1EC';
      drawRoundedRect(ctx, 72, mTop, 936, 185, 28);
      ctx.fill();
      ctx.fillStyle = '#114B5F';
      ctx.font = '800 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('⚡ HÀNH ĐỘNG 2 PHÚT NGAY HÔM NAY', 110, mTop + 52);
      ctx.fillStyle = '#334155';
      ctx.font = '500 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      const mLines = wrapCanvasText(ctx, microAction, 860).slice(0, 3);
      let my = mTop + 98;
      mLines.forEach(l => { ctx.fillText(l, 110, my); my += 38; });
    }

    // Footer watermark
    ctx.fillStyle = '#64748B';
    ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('Cẩm Nang Kỹ Năng Sống Toàn Diện · v16.4', 72, 1288);
    ctx.fillStyle = '#114B5F';
    ctx.fillText('8 Trụ cột · 64 Chuyên đề', 735, 1288);

    const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
    if (!blob) throw new Error('Failed to render PNG');

    try {
      if (typeof File === 'function' && global.navigator && typeof global.navigator.canShare === 'function' && typeof global.navigator.share === 'function') {
        const file = new File([blob], filename, { type: 'image/png' });
        if (global.navigator.canShare({ files: [file] })) {
          await global.navigator.share({ title, text: formula, files: [file] });
          return 'shared';
        }
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return 'canceled';
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    return 'downloaded';
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.v12 = {
    loadScriptOnce,
    scheduleSM2,
    previewSM2Intervals,
    initFlashcardSwipe,
    calcOfferComparison,
    exportFormulaCardPng
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.v12;
  }
})(typeof window !== 'undefined' ? window : globalThis);
