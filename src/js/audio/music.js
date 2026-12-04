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
  let userOff = false;   // khách tự bấm tắt nhạc → không tự bật lại khi chạm vào trang

  const set = playing => {
    document.body.classList.toggle('playing', playing);
    bus.emit('music:change', { playing });
  };

  // Trình duyệt di động có thể chặn phát lại khi khách quay về từ nền (Zalo, khoá màn hình...).
  // Khi đó chờ lần chạm kế tiếp vào trang rồi phát tiếp — nhạc không bị tắt hẳn.
  let armed = false;
  const resumeOnInteraction = () => {
    if (armed) return;
    armed = true;
    const go = e => {
      if (e.target.closest?.('#musicBtn, #tcPlay')) return;   // nút nhạc tự xử lý
      off();
      if (want) engine.play().catch(() => resumeOnInteraction());
    };
    const evs = ['pointerdown', 'touchend', 'keydown'];
    const off = () => { armed = false; evs.forEach(t => removeEventListener(t, go, true)); };
    evs.forEach(t => addEventListener(t, go, { capture: true, passive: true }));
  };

  const api = {
    get playing() { return want; },
    get source() { return external || 'builtin'; },
    async play() {
      want = true;
      try { await engine.play(); }
      catch (e) {
        // Nguồn ngoài hỏng hẳn (video bị gỡ, cấm nhúng, file lỗi...) → nhạc piano tự tạo
        if (external && engine.failed !== false) {
          console.warn(`[music] không phát được ${external}, chuyển sang nhạc piano tự tạo.`, e.message || e);
          external = null; engine = builtin(opts.preset);
          if (want) return api.play();
        } else if (want) {
          resumeOnInteraction();     // chỉ bị chặn tạm thời → giữ trạng thái đang phát
          set(true);
          return;
        }
        want = false;
      }
      set(want);
    },
    pause() { want = false; userOff = true; engine.pause(); set(false); },
    toggle() { if (!want) userOff = false; return want ? api.pause() : api.play(); },
    progress: () => engine.progress(),
    get engine() { return engine; }   // để debug trong Console
  };

  // Chạm vào bất kỳ đâu trên trang là phát nhạc (trình duyệt chỉ cho phát sau một thao tác).
  // Không tự bật lại nếu khách đã chủ động bấm tắt.
  const startEvents = ['pointerdown', 'touchend', 'keydown'];
  const startOnTouch = e => {
    if (e.target.closest?.('#musicBtn, #tcPlay')) return;   // nút nhạc tự xử lý
    if (want || userOff) return;
    api.play();
  };
  startEvents.forEach(t => addEventListener(t, startOnTouch, { capture: true, passive: true }));

  // Thử tự phát ngay khi mở trang. Nhiều trình duyệt chặn phát có tiếng khi khách chưa chạm,
  // khi đó nhạc sẽ phát ở lần chạm đầu tiên (startOnTouch ở trên).
  if (opts.autoplay !== false && engine.tryAutoplay) {
    engine.tryAutoplay().then(ok => { if (ok && !userOff && !want) { want = true; set(true); } });
  }

  // Tạm dừng khi khách rời trang (chuyển tab/app), phát tiếp khi quay lại
  document.addEventListener('visibilitychange', () => {
    if (!want) return;
    if (document.hidden) engine.pause();
    else engine.play().catch(() => resumeOnInteraction());
  });
  return api;
}
