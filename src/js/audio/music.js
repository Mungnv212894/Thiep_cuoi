/**
 * Trình phát nhạc nền. Chọn nguồn theo thứ tự ưu tiên trong config.music:
 *   1. youtube — link/mã video YouTube (phát qua trình phát nhúng, không cần file)
 *   2. src     — file mp3 trong assets/music
 *   3. preset  — nhạc tự tạo: "canon" (piano Canon in D, mặc định) hoặc "musicbox"
 * Nguồn 1 hoặc 2 lỗi → tự chuyển sang nhạc tự tạo.
 * Phát sự kiện 'music:change' và gắn class body.playing.
 */
import { createMusicBox } from './music-box.js';
import { createCanon } from './canon.js';
import { createYouTubePlayer, youtubeId } from './youtube.js';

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

function pickEngine({ youtube, src, preset }) {
  if (youtube) {
    const id = youtubeId(youtube);
    if (id) return { engine: createYouTubePlayer(id), external: 'YouTube' };
    console.warn('[music] link YouTube không hợp lệ:', youtube);
  }
  if (src) return { engine: createFilePlayer(src), external: 'file nhạc' };
  return { engine: builtin(preset), external: null };
}

export function createMusic(cfg, bus) {
  const opts = cfg.raw.music || {};
  let { engine, external } = pickEngine(opts);
  let want = false;

  const set = playing => {
    document.body.classList.toggle('playing', playing);
    bus.emit('music:change', { playing });
  };

  const api = {
    get playing() { return want; },
    get source() { return external || 'builtin'; },
    async play() {
      want = true;
      try { await engine.play(); }
      catch (e) {
        if (external) {
          console.warn(`[music] không phát được ${external}, chuyển sang nhạc piano tự tạo.`, e.message || e);
          external = null; engine = builtin(opts.preset);
          if (want) return api.play();
        }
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
