/** Thông tin tiệc + đếm ngược (số đổi với hiệu ứng mờ-trôi chậm). */
import { $, $$, h } from '../core/dom.js';
import { photo } from '../core/config.js';
import { pad2 } from '../core/format.js';

export default {
  name: 'party',
  init({ cfg }) {
    $('#countdownImg').src = photo(cfg.raw.photos.countdown);
    const target = cfg.dates.party.getTime();
    const box = $('#countdown');
    const cells = Object.fromEntries($$('b[data-u]', box).map(b => [b.dataset.u, b]));

    const set = (el, v) => {
      if (el.textContent === v) return;
      el.classList.add('tick');
      setTimeout(() => { el.textContent = v; el.classList.remove('tick'); }, 350);
    };
    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        clearInterval(timer);
        box.replaceWith(h('p', { class: 'countdown-done' }, diff > -86400000 ? 'Hôm nay là ngày vui!' : 'Cảm ơn bạn đã chung vui ♥'));
        return;
      }
      const s = Math.floor(diff / 1000);
      set(cells.d, String(Math.floor(s / 86400)).padStart(2, '0'));
      set(cells.h, pad2(Math.floor(s / 3600) % 24));
      set(cells.m, pad2(Math.floor(s / 60) % 60));
      set(cells.s, pad2(s % 60));
    };
    const timer = setInterval(update, 1000);
    update();
  }
};
