/** Album ảnh dạng masonry + lightbox. */
import { $, h } from '../core/dom.js';
import { photo, thumb } from '../core/config.js';
import { createLightbox } from '../components/lightbox.js';

export default {
  name: 'gallery',
  init({ cfg, bus, smooth }) {
    const grid = $('#gallery');
    const items = cfg.raw.photos.album.map((name, i) => {
      const fig = h('figure', { 'data-reveal': '', style: { '--d': `${(i % 3) * 0.12}s` }, tabindex: 0, role: 'button', 'aria-label': `Xem ảnh ${i + 1}` },
        h('img', { src: thumb(name), alt: `Ảnh cưới ${i + 1}`, loading: 'lazy', decoding: 'async' }));
      grid.append(fig);
      return { el: fig, thumb: thumb(name), full: photo(name) };
    });
    const lb = createLightbox({ items, bus, smooth });
    items.forEach((it, i) => {
      it.el.addEventListener('click', () => lb.open(i));
      it.el.addEventListener('keydown', e => { if (e.key === 'Enter') lb.open(i); });
    });
    $('#slowShowBtn').addEventListener('click', () => lb.play(0));
  }
};
