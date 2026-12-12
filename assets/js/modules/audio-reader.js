// Cẩm Nang Kỹ Năng Sống v12.0.0 — Vietnamese SpeechSynthesis Audio Reader + Media Session API
(function (global) {
  'use strict';

  function createAudioReader(opts) {
    const getLesson = opts && opts.getLesson;
    const getRate = opts && opts.getRate;
    const getPreferredViVoice = opts && opts.getPreferredViVoice;
    const buildAudioChunks = opts && opts.buildAudioChunks;
    const onToast = opts && opts.onToast;

    let isSpeakingLesson = false;
    let audioSessionToken = 0;
    let activeUtterance = null;
    let audioChunks = [];
    let audioChunkIdx = 0;

    function updateMediaSession(lesson, playing) {
      try {
        if (!global.navigator || !('mediaSession' in global.navigator)) return;
        const ms = global.navigator.mediaSession;
        if (playing && lesson && typeof global.MediaMetadata === 'function') {
          ms.metadata = new global.MediaMetadata({
            title: lesson.title || 'Chuyên đề Kỹ năng Sống',
            artist: 'Cẩm Nang Kỹ Năng Sống v12.0',
            album: `Đoạn ${audioChunkIdx + 1} / ${Math.max(1, audioChunks.length)}`,
            artwork: [
              { src: './icon-192.png', sizes: '192x192', type: 'image/png' },
              { src: './icon-512.png', sizes: '512x512', type: 'image/png' }
            ]
          });
          ms.playbackState = 'playing';
          ms.setActionHandler('play', () => { if (!isSpeakingLesson) toggle(); });
          ms.setActionHandler('pause', () => stop());
          ms.setActionHandler('stop', () => stop());
          ms.setActionHandler('previoustrack', () => jump(-1));
          ms.setActionHandler('nexttrack', () => jump(1));
        } else {
          ms.playbackState = 'none';
        }
      } catch (e) {}
    }

    function updateLiveBar(show) {
      const bar = document.getElementById('modal-audio-live-bar');
      const status = document.getElementById('modal-audio-live-status');
      if (!bar) return;
      if (!show) {
        bar.classList.add('hidden');
        return;
      }
      bar.classList.remove('hidden');
      if (status) {
        const preview = (audioChunks[audioChunkIdx] || '').slice(0, 62);
        status.textContent = `Đang đọc ${audioChunkIdx + 1}/${audioChunks.length}: ${preview}${preview.length >= 62 ? '…' : ''}`;
      }
    }

    function stop() {
      audioSessionToken += 1;
      if (activeUtterance) {
        activeUtterance.onend = null;
        activeUtterance.onerror = null;
        activeUtterance = null;
      }
      try { if (global.speechSynthesis) global.speechSynthesis.cancel(); } catch (e) {}
      isSpeakingLesson = false;
      updateMediaSession(null, false);
      updateLiveBar(false);
      const lbl = document.getElementById('modal-audio-label');
      const btn = document.getElementById('modal-audio-btn');
      const nav = document.getElementById('modal-audio-nav');
      if (lbl) lbl.textContent = 'Nghe bài';
      if (btn) {
        btn.classList.remove('bg-terracotta', 'text-white');
        btn.classList.add('bg-sand', 'text-tealDeep');
      }
      if (nav) nav.classList.add('hidden');
    }

    function speakChunkAt(idx, token) {
      if (token !== audioSessionToken || !isSpeakingLesson) return;
      if (idx < 0) idx = 0;
      if (idx >= audioChunks.length) {
        stop();
        return;
      }
      audioChunkIdx = idx;
      const lbl = document.getElementById('modal-audio-label');
      if (lbl) lbl.textContent = `Dừng (${idx + 1}/${audioChunks.length})`;
      const lesson = typeof getLesson === 'function' ? getLesson() : null;
      updateMediaSession(lesson, true);
      updateLiveBar(true);
      try {
        const utter = new global.SpeechSynthesisUtterance(audioChunks[idx]);
        activeUtterance = utter;
        utter.lang = 'vi-VN';
        const viVoice = typeof getPreferredViVoice === 'function' ? getPreferredViVoice() : null;
        if (viVoice) utter.voice = viVoice;
        const rateVal = typeof getRate === 'function' ? Number(getRate()) : 1;
        utter.rate = rateVal || Number(document.getElementById('modal-audio-rate')?.value) || 1;
        utter.onend = () => {
          if (token === audioSessionToken && isSpeakingLesson) speakChunkAt(idx + 1, token);
        };
        utter.onerror = (ev) => {
          if (token !== audioSessionToken) return;
          if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
          stop();
        };
        global.speechSynthesis.speak(utter);
      } catch (e) {
        stop();
        if (typeof onToast === 'function') onToast('Không thể khởi chạy trình đọc giọng nói');
      }
    }

    function jump(delta) {
      if (!isSpeakingLesson || !audioChunks.length) return;
      const nextIdx = Math.max(0, Math.min(audioChunks.length - 1, audioChunkIdx + delta));
      audioSessionToken += 1;
      const myToken = audioSessionToken;
      if (activeUtterance) {
        activeUtterance.onend = null;
        activeUtterance.onerror = null;
      }
      try { if (global.speechSynthesis) global.speechSynthesis.cancel(); } catch (e) {}
      speakChunkAt(nextIdx, myToken);
    }

    function toggle() {
      if (isSpeakingLesson) { stop(); return; }
      if (!('speechSynthesis' in global)) {
        if (typeof onToast === 'function') onToast('Trình duyệt hiện tại không hỗ trợ đọc giọng nói tự động');
        return;
      }
      const lesson = typeof getLesson === 'function' ? getLesson() : null;
      if (!lesson || typeof buildAudioChunks !== 'function') return;
      stop();
      audioChunks = buildAudioChunks(lesson);
      if (!audioChunks.length) return;
      audioChunkIdx = 0;

      const myToken = audioSessionToken;
      isSpeakingLesson = true;
      const btn = document.getElementById('modal-audio-btn');
      const nav = document.getElementById('modal-audio-nav');
      if (btn) {
        btn.classList.remove('bg-sand', 'text-tealDeep');
        btn.classList.add('bg-terracotta', 'text-white');
      }
      if (nav && audioChunks.length > 1) nav.classList.remove('hidden');

      const voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
      if (!voices.length && 'onvoiceschanged' in global.speechSynthesis) {
        let started = false;
        const startOnce = () => {
          if (started || myToken !== audioSessionToken) return;
          started = true;
          speakChunkAt(0, myToken);
        };
        global.speechSynthesis.onvoiceschanged = startOnce;
        setTimeout(startOnce, 250);
      } else {
        speakChunkAt(0, myToken);
      }
    }

    return {
      stop,
      toggle,
      jump,
      isSpeaking: () => isSpeakingLesson
    };
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.audioReader = { createAudioReader };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.audioReader;
  }
})(typeof window !== 'undefined' ? window : globalThis);
