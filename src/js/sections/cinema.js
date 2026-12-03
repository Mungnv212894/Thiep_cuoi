/** Trình chiếu điện ảnh: crossfade 2.8s + Ken Burns, chỉ chạy khi đang nhìn thấy. */
import { $, h } from '../core/dom.js';
import { photo } from '../core/config.js';

const INTERVAL = 6500;

export default {
  name: 'cinema',
  init({ cfg }) {
    const { cinema = [], cinemaCaptions = [] } = cfg.raw.photos;
    const section = $('#cinema');
    if (!cinema.length) { section.remove(); return; }
    section.style.setProperty('--cinema-interval', INTERVAL + 'ms');

    const stage = $('#cinemaStage'), dots = $('#cinemaDots'), cap = $('#cinemaCap');
    const slides = cinema.map((name, i) => {
      const s = h('div', { class: 'cinema-slide' + (i % 2 ? ' alt' : '') }, h('img', { src: photo(name), alt: '', loading: 'lazy' }));
      stage.append(s); return s;
    });
    const dotEls = cinema.map((_, i) => {
      const b = h('button', { 'aria-label': `Ảnh ${i + 1}`, onclick: () => go(i, true) });
      dots.append(b); return b;
    });

    let cur = -1, timer = null, visible = false;
    function go(i, manual) {
      if (i === cur) return;
      slides[cur]?.classList.remove('on'); dotEls[cur]?.classList.remove('on');
      cur = (i + slides.length) % slides.length;
      // khởi động lại animation Ken Burns
      const img = slides[cur].firstChild; img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
      slides[cur].classList.add('on');
      const d = dotEls[cur]; d.classList.remove('on'); void d.offsetWidth; d.classList.add('on');
      cap.classList.add('out');
      setTimeout(() => { cap.textContent = cinemaCaptions[cur] || ''; cap.classList.remove('out'); }, 900);
      if (manual) restart();
    }
    const restart = () => { clearInterval(timer); if (visible) timer = setInterval(() => go(cur + 1), INTERVAL); };

    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && cur < 0) go(0);
      restart();
    }, { threshold: 0.25 }).observe(section);
  }
};
