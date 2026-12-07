// Pure utility helpers — Cẩm Nang Kỹ Năng Sống v6.8
function normalizeVi(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesViQuery(haystack, rawQuery) {
  const q = normalizeVi(rawQuery);
  if (!q) return true;
  const normHay = normalizeVi(haystack);
  const tokens = q.split(' ').filter(Boolean);
  return tokens.every(t => normHay.includes(t));
}

function scoreLessonMatch(lesson, rawQuery) {
  const q = normalizeVi(rawQuery);
  if (!q) return 0;
  const title = normalizeVi(lesson.title);
  const summary = normalizeVi(lesson.summary);
  if (title.includes(q)) return 100;
  const tokens = q.split(' ').filter(Boolean);
  if (tokens.every(t => title.includes(t))) return 80;
  if (summary.includes(q)) return 60;
  if (tokens.every(t => (title + ' ' + summary).includes(t))) return 40;
  return 10;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatVND(num) {
  return Math.round(num).toLocaleString('vi-VN') + ' đ';
}

function localDateISO(offsetOrDate = 0) {
  let dt;
  if (offsetOrDate instanceof Date) {
    dt = new Date(offsetOrDate.getTime());
  } else {
    dt = new Date();
    const off = Number(offsetOrDate) || 0;
    if (off !== 0) dt.setDate(dt.getDate() + off);
  }
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function getTodayISO() {
  return localDateISO(0);
}

function addDaysISO(daysOrIso, maybeDays) {
  if (typeof daysOrIso === 'number' || (typeof daysOrIso === 'string' && /^-?\d+$/.test(daysOrIso))) {
    return localDateISO(Number(daysOrIso));
  }
  const parts = String(daysOrIso || getTodayISO()).split('-').map(Number);
  const d = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
  d.setDate(d.getDate() + (Number(maybeDays) || 0));
  return localDateISO(d);
}

function getCurrentWeekKey() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  return localDateISO(d);
}

function getPreferredViVoice() {
  try {
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    if (!voices || !voices.length) return null;
    return voices.find(v => /^vi[-_]VN$/i.test(v.lang))
      || voices.find(v => /^vi/i.test(v.lang))
      || null;
  } catch (e) {
    return null;
  }
}

function buildAudioChunks(lesson) {
  const rawParts = [
    lesson.title,
    `Tóm tắt: ${lesson.summary}`,
    lesson.mechanism ? `Bản chất và cơ chế: ${lesson.mechanism}` : '',
    'Quy trình thực hành:',
    ...(lesson.steps || []).map((st, idx) => `Bước ${idx + 1}, ${st.title}. ${st.desc}`),
    lesson.script ? `Mẫu áp dụng thực chiến: ${lesson.script}` : ''
  ].filter(Boolean);

  const splitAfterPunct = (text, re) => text.replace(re, '$1\n').split('\n').map(x => x.trim()).filter(Boolean);
  const chunks = [];
  for (const part of rawParts) {
    const clean = String(part).replace(/\s+/g, ' ').trim();
    if (clean.length <= 180) {
      chunks.push(clean);
      continue;
    }
    const rawSentences = splitAfterPunct(clean, /([.!?;—])\s+/g);
    const clauses = [];
    for (const s of rawSentences) {
      if (s.length <= 180) { clauses.push(s); continue; }
      const sub = splitAfterPunct(s, /([,:])\s+/g);
      for (const c of sub) {
        if (c.length <= 180) { clauses.push(c); continue; }
        const words = c.split(' ');
        let wbuf = '';
        for (const w of words) {
          if ((wbuf + ' ' + w).trim().length > 175 && wbuf) {
            clauses.push(wbuf.trim());
            wbuf = w;
          } else {
            wbuf = (wbuf ? wbuf + ' ' : '') + w;
          }
        }
        if (wbuf.trim()) clauses.push(wbuf.trim());
      }
    }
    let buf = '';
    for (const s of clauses) {
      if ((buf + ' ' + s).trim().length > 180 && buf) {
        chunks.push(buf.trim());
        buf = s;
      } else {
        buf = (buf ? buf + ' ' : '') + s;
      }
    }
    if (buf.trim()) chunks.push(buf.trim());
  }
  return chunks;
}

// RFC 5545 Apple Calendar (.ics) Offline Reminder Exporter (P2.3)
function escapeICSText(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function formatICSDateLocal(dateObj) {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    dateObj.getFullYear() +
    pad(dateObj.getMonth() + 1) +
    pad(dateObj.getDate()) +
    'T' +
    pad(dateObj.getHours()) +
    pad(dateObj.getMinutes()) +
    '00'
  );
}

function buildICSContent({ summary, description, rrule, startDate, durationMin = 15, alarmMin = 15 }) {
  const dtStart = startDate instanceof Date ? new Date(startDate.getTime()) : new Date();
  const dtEnd = new Date(dtStart.getTime() + durationMin * 60000);
  const nowUtc = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const uid = `kns-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@camnangkynangsong.local`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cam Nang Ky Nang Song//iOS Offline PWA v8.0//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${formatICSDateLocal(dtStart)}`,
    `DTEND:${formatICSDateLocal(dtEnd)}`,
    `SUMMARY:${escapeICSText(summary)}`,
    `DESCRIPTION:${escapeICSText(description)}`,
  ];
  if (rrule) lines.push(`RRULE:${rrule}`);
  lines.push(
    'BEGIN:VALARM',
    `TRIGGER:-PT${alarmMin}M`,
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeICSText(summary)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  );
  return lines.join('\r\n') + '\r\n';
}

function downloadICSReminder(opts) {
  const content = buildICSContent(opts);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = opts.filename || 'nhac-hoc-ky-nang-song.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  return content;
}
