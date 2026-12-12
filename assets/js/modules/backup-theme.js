// Cẩm Nang Kỹ Năng Sống v12.0.0 — Theme (Auto/Light/Sepia/Dark/OLED) & Native iOS Share Backup Module
(function (global) {
  'use strict';

  function isDarkTheme(theme) {
    if (theme === 'dark' || theme === 'oled') return true;
    if (theme === 'light' || theme === 'sepia') return false;
    return Boolean(global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function getNextTheme(currentTheme) {
    const isDark = isDarkTheme(currentTheme);
    if (currentTheme === 'oled') return 'light';
    if (currentTheme === 'dark') return 'oled';
    if (currentTheme === 'sepia') return 'dark';
    if (currentTheme === 'light') return 'sepia';
    return isDark ? 'light' : 'sepia';
  }

  function applyThemeDom(opts) {
    const theme = (opts && opts.theme) || 'auto';
    const isOled = theme === 'oled';
    const isSepia = theme === 'sepia';
    const isDark = isDarkTheme(theme);
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.classList.toggle('dark', isDark);
      document.documentElement.classList.toggle('oled', isOled);
      document.documentElement.classList.toggle('sepia', isSepia);
      const bg = isOled ? '#000000' : (isDark ? '#0B1220' : (isSepia ? '#F4ECD8' : '#FAF7F0'));
      document.documentElement.style.backgroundColor = bg;
      const metaTheme = document.getElementById('meta-theme-color');
      if (metaTheme) metaTheme.setAttribute('content', bg);
      const btn = document.getElementById('theme-toggle-btn');
      if (btn) {
        btn.innerHTML = isOled
          ? '<i data-lucide="sparkles" class="w-4 h-4 text-amberWarm"></i>'
          : (isDark
            ? '<i data-lucide="sun" class="w-4 h-4 text-amberWarm"></i>'
            : (isSepia
              ? '<i data-lucide="book-open" class="w-4 h-4 text-amber-700"></i>'
              : '<i data-lucide="moon" class="w-4 h-4"></i>'));
        btn.title = isOled
          ? 'Chế độ Đen OLED (bấm để sang Sáng)'
          : (isDark
            ? 'Chế độ Tối (bấm để sang Đen OLED)'
            : (isSepia
              ? 'Chế độ Giấy ấm Sepia (bấm để sang Tối)'
              : 'Chế độ Sáng (bấm để sang Giấy ấm Sepia)'));
      }
      document.querySelectorAll('.profile-theme-btn').forEach(tb => {
        const active = tb.dataset.themeChoice === theme;
        tb.classList.toggle('is-active', active);
        tb.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    if (opts && typeof opts.onChartsUpdate === 'function') opts.onChartsUpdate();
    if (opts && typeof opts.onIconsRefresh === 'function') opts.onIconsRefresh();
  }

  function isBackupNudgeDue(state) {
    if (!state || typeof state !== 'object') return false;
    const hasProgress = (state.completedLessons && state.completedLessons.length >= 3)
      || (state.scenarioBest && Object.keys(state.scenarioBest).length >= 2)
      || (state.lessonNotes && Object.keys(state.lessonNotes).length >= 3)
      || (state.bookmarkedLessons && state.bookmarkedLessons.length >= 5);
    if (!hasProgress) return false;
    const now = Date.now();
    if (state.backupNudgeSnoozedUntil) {
      const snoozeMs = Date.parse(state.backupNudgeSnoozedUntil);
      if (Number.isFinite(snoozeMs) && now < snoozeMs) return false;
    }
    if (!state.lastBackupAt) return true;
    const lastMs = Date.parse(state.lastBackupAt);
    if (!Number.isFinite(lastMs)) return true;
    return (now - lastMs) >= 7 * 86400000;
  }

  function formatBackupNudgeMessage(state) {
    const lCnt = (state && state.completedLessons ? state.completedLessons : []).length;
    const sCnt = state && state.scenarioBest ? Object.keys(state.scenarioBest).length : 0;
    if (!state || !state.lastBackupAt) {
      return `Bạn đã hoàn thành ${lCnt} chuyên đề và ${sCnt} kịch bản nhưng chưa sao lưu lần nào. Hãy lưu tệp JSON vào iCloud/Tệp để bảo vệ dữ liệu trên Safari.`;
    }
    const days = Math.max(7, Math.floor((Date.now() - Date.parse(state.lastBackupAt)) / 86400000));
    return `Đã ${days} ngày kể từ lần sao lưu gần nhất (${lCnt} chuyên đề, ${sCnt} kịch bản). Hãy tải bản sao lưu mới nhé.`;
  }

  function downloadJsonFile(payload, filename) {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  async function shareOrDownloadJsonFile(payload, filename) {
    const jsonStr = JSON.stringify(payload, null, 2);
    try {
      if (typeof File === 'function' && global.navigator && typeof global.navigator.canShare === 'function' && typeof global.navigator.share === 'function') {
        const file = new File([jsonStr], filename, { type: 'application/json' });
        if (global.navigator.canShare({ files: [file] })) {
          await global.navigator.share({
            title: 'Sao lưu Cẩm Nang Kỹ Năng Sống',
            text: 'Lưu tệp JSON này vào iCloud Drive hoặc Tệp (Files) trên iPhone.',
            files: [file]
          });
          return 'shared';
        }
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return 'canceled';
    }
    downloadJsonFile(payload, filename);
    return 'downloaded';
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.backupTheme = {
    isDarkTheme,
    getNextTheme,
    applyThemeDom,
    isBackupNudgeDue,
    formatBackupNudgeMessage,
    downloadJsonFile,
    shareOrDownloadJsonFile
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.backupTheme;
  }
})(typeof window !== 'undefined' ? window : globalThis);
