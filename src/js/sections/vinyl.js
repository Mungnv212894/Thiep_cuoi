/** Polaroid + đĩa than: điều khiển nhạc, đổi ảnh polaroid với hiệu ứng crossfade chậm. */
import { $, h } from '../core/dom.js';
import { thumb } from '../core/config.js';

export default {
  name: 'vinyl',
  init({ cfg, music }) {
    const p = cfg.raw.photos;
    const list = [p.polaroid, ...p.album.filter(x => x !== p.polaroid)];
    const ph = $('#polaroidPh');
    let idx = 0, busy = false;

    let cur = h('img', { src: thumb(list[0]), alt: 'Ảnh cưới', loading: 'lazy' });
    ph.append(cur);

    const show = dir => {
      if (busy) return; busy = true;
      idx = (idx + dir + list.length) % list.length;
      const next = h('img', { src: thumb(list[idx]), alt: 'Ảnh cưới', class: 'out' });
      ph.append(next);
      const go = () => requestAnimationFrame(() => {
        next.classList.remove('out'); cur.classList.add('out');
        setTimeout(() => { cur.remove(); cur = next; busy = false; }, 1800);
      });
      next.complete ? go() : (next.onload = go, next.onerror = go);
    };

    $('#tcPlay').addEventListener('click', () => music.toggle());
    $('#tcPrev').addEventListener('click', () => show(-1));
    $('#tcNext').addEventListener('click', () => show(1));

    const fill = $('#trackFill');
    setInterval(() => { if (music.playing) fill.style.width = (music.progress() * 100).toFixed(1) + '%'; }, 500);
  }
};
