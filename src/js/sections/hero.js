/** Ảnh bìa + tên cô dâu chú rể hiện từng chữ. */
import { $, $$ } from '../core/dom.js';
import { photo } from '../core/config.js';
import { splitText } from '../effects/split-text.js';

export default {
  name: 'hero',
  init({ cfg }) {
    const p = cfg.raw.photos;
    $('#heroImg').src = photo(p.heroDesktop);
    $('#heroMobile').srcset = photo(p.heroMobile || p.heroDesktop);
    let offset = 0;
    $$('.hero-names .split').forEach(el => { offset += splitText(el, { start: 0.6, step: 0.11 }, offset) + 3; });
  }
};
