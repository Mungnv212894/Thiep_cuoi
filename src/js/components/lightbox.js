/**
 * Lightbox phóng to ảnh kiểu FLIP (bay từ vị trí ảnh nhỏ ra giữa màn hình),
 * chuyển ảnh crossfade chậm, chế độ "Trình chiếu chậm", vuốt & phím tắt.
 */
import { $ } from '../core/dom.js';

const SLIDE_MS = 5000;

export function createLightbox({ items, bus, smooth }) {
  // items: [{ thumb, full, el }]
  const lb = $('#lightbox'), img = $('#lbImg'), count = $('#lbCount'), prog = $('#lbProg'), playBtn = $('#lbPlay');
  let idx = 0, isOpen = false, busy = false, timer = null, ratio = 1.5;

  const load = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });

  function fitRect(r) {
    const mw = innerWidth * (innerWidth < 700 ? 0.94 : 0.86), mh = innerHeight * 0.8;
    let w = mw, hh = mw / r; if (hh > mh) { hh = mh; w = mh * r; }
    return { left: (innerWidth - w) / 2, top: (innerHeight - hh) / 2 - 10, width: w, height: hh };
  }
  function place(rect, animate = true) {
    if (!animate) img.style.transition = 'none';
    Object.assign(img.style, { left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px' });
    if (!animate) { void img.offsetWidth; img.style.transition = ''; }
  }
  const upgrade = async i => { const big = await load(items[i].full); if (big && i === idx) img.src = big.src; };
  const updateCount = () => { count.textContent = `${idx + 1} / ${items.length}`; };

  async function open(i) {
    idx = i; isOpen = true;
    const it = items[i];
    const t = await load(it.thumb);
    ratio = t ? t.naturalWidth / t.naturalHeight : 1.5;
    img.src = it.thumb; img.classList.remove('fade', 'kb');
    const r = it.el.getBoundingClientRect();
    place({ left: r.left, top: r.top, width: r.width, height: r.height }, false);
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; smooth.disable();
    requestAnimationFrame(() => place(fitRect(ratio)));
    updateCount(); upgrade(i); bus.emit('lightbox:open');
  }

  async function close() {
    if (!isOpen) return;
    stop(); isOpen = false;
    const r = items[idx].el.getBoundingClientRect();
    const onScreen = r.bottom > 0 && r.top < innerHeight;
    if (onScreen) place({ left: r.left, top: r.top, width: r.width, height: r.height });
    else img.classList.add('fade');
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; smooth.enable();
    bus.emit('lightbox:close');
  }

  async function go(dir, fromTimer = false) {
    if (busy) return; busy = true;
    if (!fromTimer) stop();
    idx = (idx + dir + items.length) % items.length;
    img.classList.add('fade');
    const [t] = await Promise.all([load(items[idx].thumb), new Promise(r => setTimeout(r, 700))]);
    ratio = t ? t.naturalWidth / t.naturalHeight : ratio;
    img.classList.remove('kb');
    img.src = items[idx].thumb;
    place(fitRect(ratio), false);
    requestAnimationFrame(() => { img.classList.remove('fade'); if (timer) img.classList.add('kb'); });
    updateCount(); upgrade(idx);
    setTimeout(() => { busy = false; }, 600);
  }

  function runProgress() {
    prog.style.transition = 'none'; prog.style.width = '0';
    void prog.offsetWidth;
    prog.style.transition = `width ${SLIDE_MS}ms linear`; prog.style.width = '100%';
  }
  function play() {
    if (timer) return;
    timer = setInterval(() => { go(1, true); runProgress(); }, SLIDE_MS);
    img.classList.add('kb'); runProgress();
    playBtn.textContent = '❚❚ Tạm dừng';
  }
  function stop() {
    clearInterval(timer); timer = null;
    prog.style.transition = 'none'; prog.style.width = '0';
    playBtn.textContent = '▶ Trình chiếu chậm';
  }

  $('#lbClose').addEventListener('click', close);
  $('.lb-bg', lb).addEventListener('click', close);
  $('#lbPrev').addEventListener('click', () => go(-1));
  $('#lbNext').addEventListener('click', () => go(1));
  playBtn.addEventListener('click', () => (timer ? stop() : play()));
  addEventListener('keydown', e => {
    if (!isOpen) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === ' ') { e.preventDefault(); timer ? stop() : play(); }
  });
  addEventListener('resize', () => { if (isOpen) place(fitRect(ratio), false); });
  let sx = 0, sy = 0;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 90) close();
  }, { passive: true });

  return { open, close, play: (i = 0) => open(i).then(() => setTimeout(play, 1200)) };
}
