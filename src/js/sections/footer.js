/** Lời cảm ơn cuối trang + nút nhạc nổi + cánh hoa rơi. */
import { $ } from '../core/dom.js';
import { photo } from '../core/config.js';
import { petals } from '../effects/particles.js';

export default {
  name: 'footer',
  init({ cfg, bus, music }) {
    $('#footerImg').src = photo(cfg.raw.photos.footer);
    $('#musicBtn').addEventListener('click', () => music.toggle());
    if (cfg.raw.petals !== false && !cfg.flags.reducedMotion) {
      bus.on('site:opened', () => setTimeout(() => petals($('#petals')), 1500));
    }
  }
};
