/**
 * Điểm vào ứng dụng thiệp cưới.
 * Thiệp chạy hoàn toàn phía trình duyệt, không có cơ sở dữ liệu.
 * ctx được truyền cho mọi section: { cfg, bus, music, smooth }
 */
import { loadConfig } from './core/config.js';
import { bindText } from './core/dom.js';
import { createBus } from './core/bus.js';
import { createMusic } from './audio/music.js';
import { initReveal } from './effects/reveal.js';
import { initParallax } from './effects/parallax.js';
import { smoothScroll } from './effects/smooth-scroll.js';
import { initFlourish } from './effects/flourish.js';
import { initFocus } from './effects/focus.js';
import { initGlow } from './effects/glow.js';
import sections from './sections/index.js';

async function boot() {
  const cfg = loadConfig();
  document.title = `${cfg.texts.first} & ${cfg.texts.second} — Thiệp cưới`;

  const bus = createBus();
  const ctx = { cfg, bus, music: createMusic(cfg, bus), smooth: smoothScroll };

  bindText(cfg.text);
  initFocus(cfg);

  for (const s of sections) {
    try { s.init(ctx); }
    catch (e) { console.error(`[section:${s.name}]`, e); }
  }

  initReveal();
  initParallax(cfg.flags);
  smoothScroll.init(cfg.flags);
  initFlourish(cfg);
  initGlow(ctx);

  window.__wedding = ctx; // tiện debug trong console
}

boot().catch(e => {
  console.error(e);
  document.body.classList.remove('locked');
  document.body.insertAdjacentHTML('afterbegin', `<p style="position:fixed;inset:auto 0 0;z-index:999;background:#8e1f22;color:#fff;padding:12px;text-align:center;font-family:sans-serif">Lỗi tải thiệp: ${String(e.message).replace(/</g, '&lt;')}</p>`);
});
