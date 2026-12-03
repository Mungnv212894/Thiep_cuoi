/**
 * Trình phát nhạc nền: file mp3 nếu config có music.src, nếu không thì nhạc tự tạo
 * theo music.preset ("canon" piano — mặc định, hoặc "musicbox").
 * Phát sự kiện 'music:change' và gắn class body.playing.
 */
import { createMusicBox } from './music-box.js';
import { createCanon } from './canon.js';

function createFilePlayer(src) {
  const audio = new Audio(src);
  audio.loop = true; audio.preload = 'auto'; audio.volume = 0;
  let fadeTimer;
  const fadeTo = (v, done) => {
    clearInterval(fadeTimer);
    fadeTimer = setInterval(() => {
      const d = v - audio.volume;
      if (Math.abs(d) < 0.03) { audio.volume = v; clearInterval(fadeTimer); done?.(); }
      else audio.volume = Math.max(0, Math.min(1, audio.volume + Math.sign(d) * 0.03));
    }, 60);
  };
  return {
    get playing() { return !audio.paused; },
    async play() { await audio.play(); fadeTo(0.8); },
    pause() { fadeTo(0, () => audio.pause()); },
    progress() { return audio.duration ? audio.currentTime / audio.duration : 0; }
  };
}

/** Nhạc tự tạo (không cần file): "canon" = piano Canon in D (mặc định), "musicbox" = hộp nhạc. */
const builtin = preset => preset === 'musicbox' ? createMusicBox() : createCanon();

export function createMusic(cfg, bus) {
  const { src, preset } = cfg.raw.music || {};
  let engine = src ? createFilePlayer(src) : builtin(preset);
  let fellBack = false;
  let want = false;

  const set = playing => {
    document.body.classList.toggle('playing', playing);
    bus.emit('music:change', { playing });
  };

  const api = {
    get playing() { return want; },
    async play() {
      want = true;
      try { await engine.play(); }
      catch (e) {
        // File lỗi/không tồn tại → dùng nhạc tự tạo
        if (!fellBack && src) { console.warn('[music] không phát được file, chuyển sang nhạc piano tự tạo', e); fellBack = true; engine = builtin(preset); return api.play(); }
        want = false;
      }
      set(want);
    },
    pause() { want = false; engine.pause(); set(false); },
    toggle() { return want ? api.pause() : api.play(); },
    progress: () => engine.progress()
  };

  // Tạm dừng khi chuyển tab, phát lại khi quay về
  document.addEventListener('visibilitychange', () => {
    if (!want) return;
    if (document.hidden) engine.pause(); else engine.play().catch(() => {});
  });
  return api;
}
