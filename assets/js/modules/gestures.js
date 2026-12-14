// Cẩm Nang Kỹ Năng Sống v11.1.1 — Native iOS Touch Gestures Controller
// Handles: (1) Lesson modal pull-to-dismiss, (2) Left-edge swipe-back (PWA + Safari smart zone), (3) 5-Tab iPhone Home Screen live pager
(function (global) {
  'use strict';

  function isStandalonePwa() {
    try {
      return Boolean(
        (global.navigator && global.navigator.standalone) ||
        (global.matchMedia && global.matchMedia('(display-mode: standalone)').matches) ||
        (global.self !== global.top)
      );
    } catch (e) {
      return false;
    }
  }

  function initModalPullToDismiss(opts) {
    const dragHandle = opts && opts.dragHandle;
    const modalSheet = opts && opts.modalSheet;
    const modalEl = opts && opts.modalEl;
    const onClose = opts && opts.onClose;
    if (!dragHandle || !modalSheet || !modalEl) return;

    let pullIndicator = document.getElementById('pull-back-indicator');
    if (!pullIndicator && document.body) {
      pullIndicator = document.createElement('div');
      pullIndicator.id = 'pull-back-indicator';
      pullIndicator.setAttribute('aria-hidden', 'true');
      pullIndicator.textContent = '↓ Về danh sách';
      document.body.appendChild(pullIndicator);
    }

    let pullStartY = 0, pullStartX = 0, pullStartTime = 0, pullDy = 0;
    let isPulling = false, isPullDragging = false;
    let pullTimer = null;

    const clearPullTimer = () => {
      if (pullTimer) { clearTimeout(pullTimer); pullTimer = null; }
    };

    const resetPull = (animateBack = false) => {
      clearPullTimer();
      isPulling = false;
      isPullDragging = false;
      pullDy = 0;
      if (pullIndicator) {
        pullIndicator.style.opacity = '0';
        pullIndicator.style.transform = 'translateX(-50%) translateY(-10px)';
      }
      modalSheet.classList.remove('is-dragging');
      if (animateBack) {
        modalSheet.classList.add('is-edge-sliding');
        modalSheet.style.transform = 'translate3d(0, 0, 0)';
        pullTimer = setTimeout(() => {
          pullTimer = null;
          modalSheet.classList.remove('is-edge-sliding');
          modalSheet.style.transform = '';
        }, 190);
      } else {
        modalSheet.classList.remove('is-edge-sliding');
        modalSheet.style.transform = '';
      }
    };

    dragHandle.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      if (e.target && e.target.closest && e.target.closest('button, select, input, #modal-more-menu')) return;
      pullStartY = e.touches[0].clientY;
      pullStartX = e.touches[0].clientX;
      pullStartTime = Date.now();
      pullDy = 0;
      isPulling = true;
      isPullDragging = false;
    }, { passive: true });

    dragHandle.addEventListener('touchmove', (e) => {
      if (!isPulling || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - pullStartY;
      const dx = Math.abs(e.touches[0].clientX - pullStartX);
      if (!isPullDragging) {
        if (dx > 18 && dx > Math.abs(dy)) { isPulling = false; return; }
        if (dy > 8 && dy > dx * 1.1) {
          isPullDragging = true;
          modalSheet.classList.remove('is-edge-sliding');
          modalSheet.classList.add('is-dragging');
        } else {
          return;
        }
      }
      if (isPullDragging) {
        if (e.cancelable) e.preventDefault();
        pullDy = Math.max(0, Math.min(360, dy));
        modalSheet.style.transform = `translate3d(0, ${Math.round(pullDy)}px, 0)`;
        if (pullIndicator) {
          const ratio = Math.min(1, pullDy / 80);
          pullIndicator.style.opacity = String(ratio);
          pullIndicator.style.transform = `translateX(-50%) translateY(${Math.round(-10 + ratio * 12)}px)`;
          pullIndicator.textContent = pullDy >= 80 ? '↓ Thả để về danh sách' : '↓ Kéo xuống về danh sách';
        }
      }
    }, { passive: false });

    dragHandle.addEventListener('touchend', () => {
      if (!isPulling) return;
      if (!isPullDragging) { isPulling = false; return; }
      const dt = Date.now() - pullStartTime;
      const shouldClose = pullDy >= 80 || (pullDy >= 45 && dt < 220);
      if (shouldClose) {
        isPulling = false;
        isPullDragging = false;
        if (pullIndicator) pullIndicator.style.opacity = '0';
        modalSheet.classList.remove('is-dragging');
        modalSheet.classList.add('is-edge-sliding');
        modalSheet.style.transform = 'translate3d(0, 100%, 0)';
        clearPullTimer();
        pullTimer = setTimeout(() => {
          pullTimer = null;
          resetPull(false);
          if (typeof onClose === 'function') onClose();
        }, 175);
      } else {
        resetPull(true);
      }
    }, { passive: true });

    dragHandle.addEventListener('touchcancel', () => resetPull(false), { passive: true });

    return {
      cancelPending: () => resetPull(false)
    };
  }

  function initLessonModalSwipe(opts) {
    const modalEl = opts && opts.modalEl;
    const modalSheet = opts && opts.modalSheet;
    const onClose = opts && opts.onClose;
    if (!modalEl) return;

    let edgeIndicator = document.getElementById('edge-back-indicator');
    if (!edgeIndicator && document.body) {
      edgeIndicator = document.createElement('div');
      edgeIndicator.id = 'edge-back-indicator';
      edgeIndicator.setAttribute('aria-hidden', 'true');
      edgeIndicator.textContent = '← Danh sách';
      document.body.appendChild(edgeIndicator);
    }

    let touchStartX = 0, touchStartY = 0, touchStartTime = 0;
    let ignoreSwipe = false, isEdgeZone = false, isEdgeDragging = false, edgeDx = 0;
    let edgeTimer = null;

    const clearEdgeTimer = () => {
      if (edgeTimer) { clearTimeout(edgeTimer); edgeTimer = null; }
    };

    const resetEdgeDrag = (animateBack = false) => {
      clearEdgeTimer();
      isEdgeZone = false;
      isEdgeDragging = false;
      edgeDx = 0;
      if (edgeIndicator) {
        edgeIndicator.style.opacity = '0';
        edgeIndicator.style.transform = 'translateY(-50%) translateX(-12px)';
      }
      if (modalSheet) {
        modalSheet.classList.remove('is-dragging');
        if (animateBack) {
          modalSheet.classList.add('is-edge-sliding');
          modalSheet.style.transform = 'translateX(0)';
          edgeTimer = setTimeout(() => {
            edgeTimer = null;
            modalSheet.classList.remove('is-edge-sliding');
            modalSheet.style.transform = '';
          }, 190);
        } else {
          modalSheet.classList.remove('is-edge-sliding');
          modalSheet.style.transform = '';
        }
      }
    };

    modalEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) { ignoreSwipe = true; isEdgeZone = false; return; }
      const lb = document.getElementById('diagram-lightbox');
      if (lb && !lb.classList.contains('hidden')) { ignoreSwipe = true; isEdgeZone = false; return; }
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
      edgeDx = 0;
      isEdgeDragging = false;
      const target = e.target;
      const blockedTarget = Boolean(
        (target && target.closest && target.closest('.overflow-x-auto, input, textarea, select, pre, table, #modal-more-menu')) ||
        (global.getSelection && global.getSelection().toString().length > 0)
      );
      // Smart left-edge zone: 0..48px in standalone PWA/Canvas, 14..56px in regular Safari browser (avoids Safari OS Back conflict)
      const standalone = isStandalonePwa();
      const inEdgeZone = standalone
        ? (touchStartX <= 48)
        : (touchStartX >= 14 && touchStartX <= 56);
      if (inEdgeZone && !blockedTarget) {
        isEdgeZone = true;
        ignoreSwipe = true;
      } else {
        isEdgeZone = false;
        ignoreSwipe = blockedTarget || (!standalone && touchStartX < 14);
      }
    }, { passive: true });

    modalEl.addEventListener('touchmove', (e) => {
      if (!isEdgeZone || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;
      if (!isEdgeDragging) {
        if (Math.abs(dy) > 18 && Math.abs(dy) > Math.abs(dx)) {
          isEdgeZone = false;
          return;
        }
        if (dx > 10 && dx > Math.abs(dy) * 1.3) {
          isEdgeDragging = true;
          if (modalSheet) {
            modalSheet.classList.remove('is-edge-sliding');
            modalSheet.classList.add('is-dragging');
          }
        } else {
          return;
        }
      }
      if (isEdgeDragging) {
        if (e.cancelable) e.preventDefault();
        edgeDx = Math.max(0, Math.min(global.innerWidth || 430, dx));
        if (modalSheet) modalSheet.style.transform = `translateX(${edgeDx}px)`;
        if (edgeIndicator) {
          const ratio = Math.min(1, edgeDx / 90);
          edgeIndicator.style.opacity = String(ratio);
          edgeIndicator.style.transform = `translateY(-50%) translateX(${Math.round(-12 + ratio * 16)}px)`;
          edgeIndicator.textContent = edgeDx >= 85 ? '← Thả để quay lại' : '← Danh sách';
        }
      }
    }, { passive: false });

    modalEl.addEventListener('touchend', (e) => {
      if (isEdgeDragging) {
        const dt = Date.now() - touchStartTime;
        const shouldClose = edgeDx >= 85 || (edgeDx >= 48 && dt < 220);
        if (shouldClose && modalSheet) {
          isEdgeZone = false;
          isEdgeDragging = false;
          if (edgeIndicator) edgeIndicator.style.opacity = '0';
          modalSheet.classList.remove('is-dragging');
          modalSheet.classList.add('is-edge-sliding');
          modalSheet.style.transform = 'translateX(100%)';
          clearEdgeTimer();
          edgeTimer = setTimeout(() => {
            edgeTimer = null;
            resetEdgeDrag(false);
            if (typeof onClose === 'function') onClose();
          }, 170);
        } else {
          resetEdgeDrag(true);
        }
        return;
      }
      isEdgeZone = false;
      if (ignoreSwipe || !e.changedTouches || e.changedTouches.length !== 1) return;
      if (global.getSelection && global.getSelection().toString().length > 0) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dy) > 45 || Math.abs(dx) < 75) return;
      const tabOrder = ['core', 'deep', 'practice'];
      const activeBtn = modalEl.querySelector('.reader-tab-btn.is-active');
      const cur = activeBtn ? activeBtn.dataset.readerTab : 'core';
      const idx = tabOrder.indexOf(cur);
      const nextIdx = dx < 0 ? Math.min(tabOrder.length - 1, idx + 1) : Math.max(0, idx - 1);
      if (nextIdx !== idx) {
        const targetBtn = modalEl.querySelector(`.reader-tab-btn[data-reader-tab="${tabOrder[nextIdx]}"]`);
        if (targetBtn) targetBtn.click();
      }
    }, { passive: true });

    modalEl.addEventListener('touchcancel', () => resetEdgeDrag(false), { passive: true });

    return {
      cancelPending: () => resetEdgeDrag(false)
    };
  }

  function initMainTabLivePager(opts) {
    // v13.0 Quiet iOS: Follow Apple HIG — disable full-body horizontal 5-tab swiping by default
    // to prevent accidental tab switches during vertical/diagonal scroll or horizontal strips.
    if (!opts || opts.enabled !== true) {
      return {
        cancelPendingSwipe: () => {},
        invalidatePeekCache: () => {}
      };
    }
    const mainContentEl = opts && opts.mainContentEl;
    const tabOrder = (opts && opts.tabOrder) || ['home', 'library', 'tools', 'assess', 'profile'];
    const getActiveView = opts && opts.getActiveView;
    const hasOpenOverlay = opts && opts.hasOpenOverlay;
    const onPreparePeek = opts && opts.onPreparePeek;
    const onCommitView = opts && opts.onCommitView;
    if (!mainContentEl) return;

    let dotsEl = document.getElementById('ios-swipe-dots');
    if (!dotsEl && document.body) {
      dotsEl = document.createElement('div');
      dotsEl.id = 'ios-swipe-dots';
      dotsEl.setAttribute('aria-hidden', 'true');
      dotsEl.innerHTML = tabOrder.map((v) => `<span class="ios-dot" data-dot-view="${v}"></span>`).join('');
      document.body.appendChild(dotsEl);
    }

    let edgeGlowEl = document.getElementById('ios-edge-glow');
    if (!edgeGlowEl && document.body) {
      edgeGlowEl = document.createElement('div');
      edgeGlowEl.id = 'ios-edge-glow';
      edgeGlowEl.setAttribute('aria-hidden', 'true');
      document.body.appendChild(edgeGlowEl);
    }

    let tabSwipeX = 0, tabSwipeY = 0, tabSwipeTime = 0, lastDx = 0;
    let axisLock = null, ignoreTabSwipe = false, isSettling = false;
    let curViewEl = null, peekViewEl = null, peekViewName = '', peekDir = 0;
    let tabSwipeSettleTimer = null;
    const preparedPeekSet = new Set();

    const isInsideHorizontalScroller = (node) => {
      let cur = node;
      while (cur && cur !== mainContentEl && cur !== document.body) {
        if (cur.scrollWidth && cur.clientWidth && cur.scrollWidth > cur.clientWidth + 6) {
          const style = global.getComputedStyle ? global.getComputedStyle(cur) : null;
          const ox = style ? style.overflowX : '';
          if (ox === 'auto' || ox === 'scroll') return true;
        }
        cur = cur.parentElement;
      }
      return false;
    };

    const updateSwipeDots = (activeViewName, visible) => {
      if (!dotsEl) return;
      dotsEl.classList.toggle('is-visible', Boolean(visible));
      dotsEl.querySelectorAll('.ios-dot').forEach(d => {
        d.classList.toggle('is-active', d.dataset.dotView === activeViewName);
      });
    };

    const cleanupPeekEl = (hidePeek) => {
      if (peekViewEl) {
        peekViewEl.classList.remove('is-ios-dragging', 'is-ios-settling', 'is-ios-peek');
        peekViewEl.style.transform = '';
        peekViewEl.style.top = '';
        if (hidePeek) peekViewEl.classList.add('hidden');
        peekViewEl = null;
      }
      peekViewName = '';
      peekDir = 0;
    };

    const setEdgeGlow = (side) => {
      if (!edgeGlowEl) return;
      edgeGlowEl.classList.toggle('is-glow-left', side === 'left');
      edgeGlowEl.classList.toggle('is-glow-right', side === 'right');
    };

    const cleanupAllDrag = (hidePeek) => {
      if (tabSwipeSettleTimer) {
        clearTimeout(tabSwipeSettleTimer);
        tabSwipeSettleTimer = null;
      }
      if (curViewEl) {
        curViewEl.classList.remove('is-ios-dragging', 'is-ios-settling');
        curViewEl.style.transform = '';
        curViewEl = null;
      }
      cleanupPeekEl(hidePeek);
      setEdgeGlow('');
      updateSwipeDots(getActiveView ? getActiveView() : 'home', false);
      axisLock = null;
      lastDx = 0;
      isSettling = false;
    };

    mainContentEl.addEventListener('touchstart', (e) => {
      if (isSettling || e.touches.length !== 1 || (hasOpenOverlay && hasOpenOverlay())) {
        ignoreTabSwipe = true;
        return;
      }
      tabSwipeX = e.touches[0].clientX;
      tabSwipeY = e.touches[0].clientY;
      tabSwipeTime = Date.now();
      lastDx = 0;
      axisLock = null;
      const target = e.target;
      ignoreTabSwipe = Boolean(
        tabSwipeX < 18 ||
        (global.innerWidth && tabSwipeX > global.innerWidth - 18) ||
        (target && target.closest && target.closest('input, textarea, select, canvas, [draggable="true"], .overflow-x-auto, #fc-card-area, #scenario-selector, #guided-tracks-tabs')) ||
        isInsideHorizontalScroller(target) ||
        (global.getSelection && global.getSelection().toString().length > 0)
      );
      if (!ignoreTabSwipe) {
        const curName = (getActiveView && getActiveView()) || 'home';
        preparedPeekSet.add(curName);
        curViewEl = document.getElementById(`view-${curName}`);
      }
    }, { passive: true });

    mainContentEl.addEventListener('touchmove', (e) => {
      if (ignoreTabSwipe || isSettling || !curViewEl || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - tabSwipeX;
      const dy = e.touches[0].clientY - tabSwipeY;

      if (axisLock === null) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        if (Math.abs(dy) >= Math.abs(dx) * 0.9) {
          axisLock = 'y';
          return;
        }
        axisLock = 'x';
        curViewEl.classList.add('is-ios-dragging');
      }
      if (axisLock !== 'x') return;

      if (e.cancelable) e.preventDefault();
      const screenW = Math.max(320, global.innerWidth || 430);
      const curName = (getActiveView && getActiveView()) || 'home';
      const curIdx = tabOrder.indexOf(curName);
      const dir = dx < 0 ? 1 : -1;
      const nextIdx = curIdx + dir;
      const isBoundary = nextIdx < 0 || nextIdx >= tabOrder.length;

      if (isBoundary) {
        cleanupPeekEl(true);
        const damped = Math.round(dx * 0.25);
        lastDx = damped;
        curViewEl.style.transform = `translate3d(${damped}px, 0, 0)`;
        setEdgeGlow(Math.abs(dx) > 16 ? (dx > 0 ? 'left' : 'right') : '');
        updateSwipeDots(curName, true);
        return;
      }
      setEdgeGlow('');

      const targetName = tabOrder[nextIdx];
      if (peekViewName !== targetName) {
        cleanupPeekEl(true);
        peekViewName = targetName;
        peekDir = dir;
        peekViewEl = document.getElementById(`view-${targetName}`);
        if (peekViewEl) {
          if (!preparedPeekSet.has(targetName)) {
            preparedPeekSet.add(targetName);
            if (typeof onPreparePeek === 'function') onPreparePeek(targetName);
          }
          const mainRect = mainContentEl.getBoundingClientRect ? mainContentEl.getBoundingClientRect() : { top: 0 };
          const scrollOffset = Math.max(24, Math.round(-mainRect.top + 64));
          peekViewEl.style.top = `${(global.scrollY || 0) > 40 ? scrollOffset : 24}px`;
          peekViewEl.classList.remove('hidden');
          peekViewEl.classList.add('is-ios-peek', 'is-ios-dragging');
        }
      }

      const clampedDx = Math.max(-screenW, Math.min(screenW, dx));
      lastDx = clampedDx;
      const gap = 14;
      curViewEl.style.transform = `translate3d(${Math.round(clampedDx)}px, 0, 0)`;
      if (peekViewEl) {
        const peekX = Math.round(dir * (screenW + gap) + clampedDx);
        peekViewEl.style.transform = `translate3d(${peekX}px, 0, 0)`;
      }
      const crossed = Math.abs(clampedDx) >= screenW * 0.24;
      updateSwipeDots(crossed ? targetName : curName, true);
    }, { passive: false });

    const finishTabSwipe = () => {
      if (ignoreTabSwipe || axisLock !== 'x' || !curViewEl) {
        if (!isSettling) cleanupAllDrag(true);
        return;
      }
      isSettling = true;
      const screenW = Math.max(320, global.innerWidth || 430);
      const dt = Date.now() - tabSwipeTime;
      const gap = 14;
      const shouldSwitch = Boolean(peekViewEl && peekViewName && (Math.abs(lastDx) >= screenW * 0.24 || (Math.abs(lastDx) >= 42 && dt < 240)));

      curViewEl.classList.remove('is-ios-dragging');
      curViewEl.classList.add('is-ios-settling');
      if (peekViewEl) {
        peekViewEl.classList.remove('is-ios-dragging');
        peekViewEl.classList.add('is-ios-settling');
      }

      setEdgeGlow('');
      if (tabSwipeSettleTimer) {
        clearTimeout(tabSwipeSettleTimer);
        tabSwipeSettleTimer = null;
      }
      if (shouldSwitch) {
        const targetView = peekViewName;
        const dir = peekDir;
        curViewEl.style.transform = `translate3d(${-dir * (screenW + gap)}px, 0, 0)`;
        peekViewEl.style.transform = 'translate3d(0, 0, 0)';
        updateSwipeDots(targetView, true);
        tabSwipeSettleTimer = setTimeout(() => {
          tabSwipeSettleTimer = null;
          cleanupAllDrag(false);
          if (typeof onCommitView === 'function') onCommitView(targetView);
        }, 265);
      } else {
        curViewEl.style.transform = 'translate3d(0, 0, 0)';
        if (peekViewEl) peekViewEl.style.transform = `translate3d(${peekDir * (screenW + gap)}px, 0, 0)`;
        tabSwipeSettleTimer = setTimeout(() => {
          tabSwipeSettleTimer = null;
          cleanupAllDrag(true);
        }, 255);
      }
    };

    mainContentEl.addEventListener('touchend', finishTabSwipe, { passive: true });
    mainContentEl.addEventListener('touchcancel', () => cleanupAllDrag(true), { passive: true });

    return {
      cancelPendingSwipe: () => {
        if (tabSwipeSettleTimer || isSettling || curViewEl || peekViewEl) {
          cleanupAllDrag(true);
        }
      },
      invalidatePeekCache: () => {
        preparedPeekSet.clear();
      }
    };
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.gestures = {
    isStandalonePwa,
    initModalPullToDismiss,
    initLessonModalSwipe,
    initMainTabLivePager
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.gestures;
  }
})(typeof window !== 'undefined' ? window : globalThis);
