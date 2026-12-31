// State Schema, Validation & Persistence Module — Cẩm Nang Kỹ Năng Sống v16.4.0
(function (global) {
  'use strict';

    const STORAGE_KEY = 'cam_nang_kns_state_v3';
    const DEFAULT_STATE = {
      activeView: 'home',
      activeToolTab: 'eisenhower',
      homeMode: 'today',
      onboardingDone: false,
      userPersona: '',
      theme: 'auto',
      fontScale: 'md',
      soundEnabled: true,
      lastBackupAt: '',
      backupNudgeSnoozedUntil: '',
      completedLessons: [],
      bookmarkedLessons: [],
      lessonChecklists: {},
      lessonNotes: {},
      flashStatus: {},
      flashSchedule: {},
      microActions: {},
      planDoneDays: [],
      planWeekKey: '',
      trackProgress: {},
      weeklyReviews: [],
      streak: { count: 1, lastDate: '' },
      wheelScores: { eq: 6, comm: 6, think: 6, time: 5, finance: 5, health: 6, learn: 6, legal: 5 },
      budgetRatios: [50, 30, 20],
      quizBestScore: null,
      quizQuickBest: null,
      pillarQuizBest: {},
      quizSession: null,
      scenarioBest: {},
      pinnedTemplates: [],
      userAutoFill: { name: '', phone: '', email: '', role: '' },
      eisenhowerTasks: [
        { id: 't1', text: 'Hoàn thành công việc có hạn chót hôm nay', quad: 'q1', done: false },
        { id: 't2', text: 'Tập thể dục 30 phút & lập kế hoạch tuần', quad: 'q2', done: false },
        { id: 't3', text: 'Trả lời email / tin nhắn không khẩn cấp', quad: 'q3', done: false },
        { id: 't4', text: 'Hạn chế lướt mạng xã hội vô định', quad: 'q4', done: false }
      ],
      pomoSessions: 0
    };

    function isPlainObject(v) { return typeof v === 'object' && v !== null && !Array.isArray(v); }
    function clampInt(v, min, max, fallback) {
      const n = Number(v);
      return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : fallback;
    }

    function sanitizeState(raw, ctx = {}) {
      const base = JSON.parse(JSON.stringify(DEFAULT_STATE));
      if (!isPlainObject(raw)) return base;

      const validViews = new Set(['home', 'library', 'tools', 'assess', 'profile']);
      const validTools = new Set(['eisenhower', 'focus', 'budget', 'sos', 'templates', 'builder', 'decision']);
      const validFScales = new Set(['sm', 'md', 'lg']);
      const validThemes = new Set(['light', 'sepia', 'dark', 'oled', 'auto']);
      const _lessons = Array.isArray(ctx.lessons) ? ctx.lessons : [];
      const validLessonIds = _lessons.length ? new Set(_lessons.map(l => l.id)) : null;
      const keepLessonId = (id) => typeof id === 'string' && /^[a-z0-9-]+$/i.test(id) && (!validLessonIds || validLessonIds.has(id));

      base.activeView = validViews.has(raw.activeView) ? raw.activeView : 'home';
      base.activeToolTab = validTools.has(raw.activeToolTab) ? raw.activeToolTab : 'eisenhower';
      base.homeMode = raw.homeMode === 'deep' ? 'deep' : 'today';
      base.theme = validThemes.has(raw.theme) ? raw.theme : 'auto';
      base.onboardingDone = Boolean(raw.onboardingDone);
      const _personas = ctx.personaPacks && typeof ctx.personaPacks === "object" ? ctx.personaPacks : {};
      const validPersonas = Object.keys(_personas).length ? new Set(Object.keys(_personas)) : null;
      base.userPersona = typeof raw.userPersona === 'string' && /^[a-z0-9_-]{1,30}$/i.test(raw.userPersona) && (!validPersonas || validPersonas.has(raw.userPersona)) ? raw.userPersona : '';
      base.fontScale = validFScales.has(raw.fontScale) ? raw.fontScale : 'md';
      base.soundEnabled = typeof raw.soundEnabled === 'boolean' ? raw.soundEnabled : true;
      base.lastBackupAt = typeof raw.lastBackupAt === 'string' && raw.lastBackupAt.length <= 40 ? raw.lastBackupAt : '';
      base.backupNudgeSnoozedUntil = typeof raw.backupNudgeSnoozedUntil === 'string' && raw.backupNudgeSnoozedUntil.length <= 40 ? raw.backupNudgeSnoozedUntil : '';

      if (Array.isArray(raw.completedLessons)) {
        base.completedLessons = Array.from(new Set(raw.completedLessons.filter(keepLessonId)));
      }
      if (Array.isArray(raw.bookmarkedLessons)) {
        base.bookmarkedLessons = Array.from(new Set(raw.bookmarkedLessons.filter(keepLessonId)));
      }
      if (isPlainObject(raw.lessonChecklists)) {
        for (const [k, v] of Object.entries(raw.lessonChecklists)) {
          if (keepLessonId(k) && Array.isArray(v)) {
            base.lessonChecklists[k] = Array.from(new Set(v.map(x => Number(x)).filter(n => Number.isInteger(n) && n >= 0 && n < 50)));
          }
        }
      }
      if (isPlainObject(raw.lessonNotes)) {
        for (const [k, v] of Object.entries(raw.lessonNotes)) {
          if (keepLessonId(k) && typeof v === 'string') base.lessonNotes[k] = v.slice(0, 5000);
        }
      }
      const keepCardId = (k) => {
        if (typeof k !== 'string') return false;
        const baseId = (k.endsWith('::limit') || k.endsWith('::apply')) ? k.slice(0, -7) : k;
        return keepLessonId(baseId);
      };
      if (isPlainObject(raw.flashStatus)) {
        for (const [k, v] of Object.entries(raw.flashStatus)) {
          if (keepCardId(k) && (v === 'known' || v === 'review')) base.flashStatus[k] = v;
        }
      }
      if (isPlainObject(raw.flashSchedule)) {
        for (const [k, v] of Object.entries(raw.flashSchedule)) {
          if (keepCardId(k) && isPlainObject(v)) {
            const nextDate = typeof v.nextDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v.nextDate) ? v.nextDate : '';
            const ef = Number(v.ef);
            base.flashSchedule[k] = {
              level: clampInt(v.level, 0, 4, 0),
              reps: clampInt(v.reps !== undefined ? v.reps : v.level, 0, 100, 0),
              interval: clampInt(v.interval, 1, 365, 1),
              ef: Number.isFinite(ef) ? Math.max(1.3, Math.min(2.8, Math.round(ef * 100) / 100)) : 2.5,
              nextDate
            };
          }
        }
      }
      base.wheelSnapshots = [];
      if (Array.isArray(raw.wheelSnapshots)) {
        base.wheelSnapshots = raw.wheelSnapshots.slice(-12).filter(isPlainObject).map(snap => {
          const scores = {};
          PILLARS.forEach(p => { scores[p.id] = clampInt(snap.scores && snap.scores[p.id], 1, 10, 5); });
          return { date: typeof snap.date === 'string' ? snap.date.slice(0, 20) : '', scores };
        }).filter(s => s.date);
      }
      if (isPlainObject(raw.microActions)) {
        for (const [k, v] of Object.entries(raw.microActions)) {
          if (keepLessonId(k) && isPlainObject(v)) {
            base.microActions[k] = { done: Boolean(v.done), log: typeof v.log === 'string' ? v.log.slice(0, 2000) : '' };
          }
        }
      }
      if (Array.isArray(raw.planDoneDays)) {
        base.planDoneDays = Array.from(new Set(raw.planDoneDays.map(Number).filter(n => Number.isInteger(n) && n >= 0 && n <= 6)));
      }
      base.planWeekKey = typeof raw.planWeekKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.planWeekKey) ? raw.planWeekKey : '';

      if (isPlainObject(raw.trackProgress)) {
        for (const [tid, tv] of Object.entries(raw.trackProgress)) {
          if (typeof tid === 'string' && /^[a-z0-9-]+$/i.test(tid) && isPlainObject(tv)) {
            base.trackProgress[tid] = {
              preScore: clampInt(tv.preScore, 1, 10, 5),
              postScore: clampInt(tv.postScore, 1, 10, 5),
              doneIndices: Array.isArray(tv.doneIndices) ? Array.from(new Set(tv.doneIndices.map(Number).filter(n => Number.isInteger(n) && n >= 0 && n < 30))) : []
            };
          }
        }
      }
      if (Array.isArray(raw.weeklyReviews)) {
        base.weeklyReviews = raw.weeklyReviews.filter(isPlainObject).slice(0, 100).map(r => ({
          date: typeof r.date === 'string' ? r.date.slice(0, 30) : '',
          win: typeof r.win === 'string' ? r.win.slice(0, 1000) : '',
          trap: typeof r.trap === 'string' ? r.trap.slice(0, 1000) : '',
          lesson: typeof r.lesson === 'string' ? r.lesson.slice(0, 1000) : '',
          next: typeof r.next === 'string' ? r.next.slice(0, 1000) : ''
        }));
      }
      if (isPlainObject(raw.streak)) {
        base.streak = {
          count: clampInt(raw.streak.count, 1, 10000, 1),
          lastDate: typeof raw.streak.lastDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.streak.lastDate) ? raw.streak.lastDate : ''
        };
      }
      if (isPlainObject(raw.wheelScores)) {
        for (const pid of Object.keys(DEFAULT_STATE.wheelScores)) {
          base.wheelScores[pid] = clampInt(raw.wheelScores[pid], 1, 10, DEFAULT_STATE.wheelScores[pid]);
        }
      }
      if (Array.isArray(raw.budgetRatios) && raw.budgetRatios.length === 3) {
        const nums = raw.budgetRatios.map(x => clampInt(x, 0, 100, 0));
        if (nums[0] + nums[1] + nums[2] === 100) base.budgetRatios = nums;
      }
      base.quizBestScore = raw.quizBestScore === null || raw.quizBestScore === undefined
        ? null
        : clampInt(raw.quizBestScore, 0, 200, 0);
      base.quizQuickBest = raw.quizQuickBest === null || raw.quizQuickBest === undefined
        ? null
        : clampInt(raw.quizQuickBest, 0, 15, 0);
      if (isPlainObject(raw.pillarQuizBest)) {
        for (const pid of Object.keys(DEFAULT_STATE.wheelScores)) {
          if (raw.pillarQuizBest[pid] !== undefined) {
            base.pillarQuizBest[pid] = clampInt(raw.pillarQuizBest[pid], 0, 50, 0);
          }
        }
      }
      if (isPlainObject(raw.quizSession) && Array.isArray(raw.quizSession.items)) {
        const validQuizPillars = new Set(['all', ...PILLARS.map(p => p.id)]);
        const cleanItems = raw.quizSession.items
          .filter(x => isPlainObject(x)
            && Number.isInteger(x.qIdx) && x.qIdx >= 0 && x.qIdx < 200
            && Array.isArray(x.optOrder) && x.optOrder.length === 4
            && [0, 1, 2, 3].every(v => x.optOrder.includes(v)))
          .slice(0, 200);
        if (cleanItems.length > 0) {
          base.quizSession = {
            mode: ['full', 'quick15', 'missed'].includes(raw.quizSession.mode) ? raw.quizSession.mode : 'quick15',
            pillarFilter: validQuizPillars.has(raw.quizSession.pillarFilter) ? raw.quizSession.pillarFilter : 'all',
            items: cleanItems,
            idx: clampInt(raw.quizSession.idx, 0, cleanItems.length - 1, 0),
            score: clampInt(raw.quizSession.score, 0, cleanItems.length, 0),
            answered: Boolean(raw.quizSession.answered),
            selected: raw.quizSession.selected === null || raw.quizSession.selected === undefined ? null : clampInt(raw.quizSession.selected, 0, 3, 0),
            finished: Boolean(raw.quizSession.finished),
            missedLessonIds: Array.isArray(raw.quizSession.missedLessonIds)
              ? raw.quizSession.missedLessonIds.filter(x => typeof x === 'string' && /^[a-z0-9-]{1,30}$/i.test(x)).slice(0, 120)
              : [],
            missedQIndices: Array.isArray(raw.quizSession.missedQIndices)
              ? raw.quizSession.missedQIndices.filter(x => Number.isInteger(x) && x >= 0 && x < 500).slice(0, 120)
              : []
          };
        }
      }
      if (Array.isArray(raw.eisenhowerTasks)) {
        const validQuads = new Set(['q1', 'q2', 'q3', 'q4']);
        base.eisenhowerTasks = raw.eisenhowerTasks.filter(isPlainObject).slice(0, 200).map((t, idx) => ({
          id: typeof t.id === 'string' && /^[a-z0-9_-]{1,40}$/i.test(t.id) ? t.id : ('t_' + idx + '_' + Date.now()),
          text: typeof t.text === 'string' ? t.text.slice(0, 300) : '',
          quad: validQuads.has(t.quad) ? t.quad : 'q2',
          done: Boolean(t.done)
        })).filter(t => t.text.length > 0);
      }
      if (isPlainObject(raw.scenarioBest)) {
        for (const [sid, sv] of Object.entries(raw.scenarioBest)) {
          if (typeof sid === 'string' && /^[a-z0-9_-]{1,40}$/i.test(sid) && isPlainObject(sv)) {
            const maxS = clampInt(sv.maxScore, 1, 100, 30);
            const scV = clampInt(sv.score, 0, maxS, 0);
            base.scenarioBest[sid] = { score: scV, maxScore: maxS, pct: clampInt(sv.pct, 0, 100, Math.round((scV / maxS) * 100)) };
          }
        }
      }
      if (Array.isArray(raw.pinnedTemplates)) {
        base.pinnedTemplates = Array.from(new Set(raw.pinnedTemplates.map(Number).filter(n => Number.isInteger(n) && n >= 0 && n < 100))).slice(0, 50);
      }
      if (isPlainObject(raw.userAutoFill)) {
        base.userAutoFill = {
          name: typeof raw.userAutoFill.name === 'string' ? raw.userAutoFill.name.slice(0, 120) : '',
          phone: typeof raw.userAutoFill.phone === 'string' ? raw.userAutoFill.phone.slice(0, 30) : '',
          email: typeof raw.userAutoFill.email === 'string' ? raw.userAutoFill.email.slice(0, 120) : '',
          role: typeof raw.userAutoFill.role === 'string' ? raw.userAutoFill.role.slice(0, 120) : ''
        };
      }
      base.pomoSessions = clampInt(raw.pomoSessions, 0, 100000, 0);
      return base;
    }

    function loadState(ctx = {}) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('cam_nang_kns_state_v2') || localStorage.getItem('cam_nang_kns_state_v1');
        if (!raw) return sanitizeState(null, ctx);
        return sanitizeState(JSON.parse(raw), ctx);
      } catch (e) {
        return sanitizeState(null, ctx);
      }
    }


  global.KNS_STATE_STORE = {
    STORAGE_KEY,
    DEFAULT_STATE,
    isPlainObject,
    clampInt,
    sanitizeState,
    loadState
  };
})(window);
