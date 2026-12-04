/** Lịch trình ngày cưới — đường kẻ vàng chạy theo vị trí cuộn. */
import { $, h } from '../core/dom.js';

const ICONS = ['welcome', 'toast', 'rings', 'car', 'heart'];

export default {
  name: 'timeline',
  init({ cfg }) {
    const tl = $('#timeline');
    const items = cfg.raw.schedule || [];
    if (!items.length) { $('#schedule').remove(); return; }
    items.forEach((it, i) => {
      const icon = ICONS.includes(it.icon) ? it.icon : 'heart';
      const row = h('div', { class: 'tl-item', 'data-reveal': i % 2 ? 'right' : 'left' }, [
        h('div', { class: 'tl-time' }, [it.time, it.day ? h('small', { class: 'tl-day' }, it.day) : null]),
        h('div', { class: 'tl-icon', html: `<svg><use href="#ic-${icon}"/></svg>` }),
        h('div', { class: 'tl-title' }, it.title)
      ]);
      tl.append(row);
    });

    const fill = $('#tlFill');
    const update = () => {
      const r = tl.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight * 0.7 - r.top) / r.height));
      fill.style.height = (p * 100).toFixed(1) + '%';
    };
    addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    update();
  }
};
