/** Màn hình phong bì: mở con dấu → lật nắp → rút thiệp → mờ dần vào trang. */
import { $, wait } from '../core/dom.js';
import { dust } from '../effects/particles.js';

// Mốc thời gian (ms) của trình tự mở — chỉnh để nhanh/chậm hơn
const STEPS = { seal: 0, flap: 600, flapBehind: 1550, letter: 1900, fade: 3900, opened: 4100, remove: 6400 };

export default {
  name: 'intro',
  init({ cfg, bus, music }) {
    const intro = $('#intro');
    const body = document.body;

    const finish = () => {
      body.classList.remove('locked');
      body.classList.add('opened');
      bus.emit('site:opened');
    };

    if (cfg.flags.skipIntro) { intro.remove(); finish(); return; }

    const fx = cfg.flags.reducedMotion ? null : dust($('#dust'));
    let opening = false;

    const open = async () => {
      if (opening) return; opening = true;
      bus.emit('intro:open');
      music.play();                         // phải gọi trong thao tác của người dùng
      const at = (cls, t) => wait(t).then(() => intro.classList.add(cls));
      at('s1', STEPS.seal); at('s2', STEPS.flap); at('s3', STEPS.flapBehind); at('s4', STEPS.letter); at('s5', STEPS.fade);
      await wait(STEPS.opened); scrollTo(0, 0); finish();
      await wait(STEPS.remove - STEPS.opened); fx?.stop(); intro.remove();
    };

    $('#openBtn').addEventListener('click', open);
    $('#openBtn2').addEventListener('click', open);
    $('#envelope').addEventListener('click', open);
    addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && document.contains(intro)) { e.preventDefault(); open(); } });
  }
};
