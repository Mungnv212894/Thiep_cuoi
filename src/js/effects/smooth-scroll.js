/**
 * Cuộn mượt có quán tính (cảm giác "slow motion") cho chuột trên máy tính.
 * Điện thoại / bàn di chuột cảm ứng giữ cuộn gốc của trình duyệt.
 * Phần tử có class .no-smooth (vd: khung lời chúc) được cuộn bình thường.
 */
const EASE = 0.075;
let target = 0, current = 0, running = false, enabled = false;

const maxY = () => document.documentElement.scrollHeight - innerHeight;
const clamp = v => Math.max(0, Math.min(maxY(), v));

function tick() {
  current += (target - current) * EASE;
  if (Math.abs(target - current) < 0.5) { current = target; running = false; }
  window.scrollTo(0, current);
  if (running) requestAnimationFrame(tick);
}

function onWheel(e) {
  if (!enabled || e.ctrlKey || document.body.classList.contains('locked')) return;
  const inner = e.target.closest?.('.no-smooth');
  if (inner && inner.scrollHeight > inner.clientHeight) return;
  e.preventDefault();
  const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
  target = clamp(target + e.deltaY * unit);
  if (!running) { running = true; current = scrollY; requestAnimationFrame(tick); }
}

export const smoothScroll = {
  init({ reducedMotion }) {
    if (reducedMotion) return;
    enabled = true;
    target = current = scrollY;
    addEventListener('wheel', onWheel, { passive: false });
    addEventListener('scroll', () => { if (!running) target = current = scrollY; }, { passive: true });
    addEventListener('resize', () => { target = clamp(target); });
  },
  enable() { enabled = true; },
  disable() { enabled = false; running = false; },
  /** Cuộn tới phần tử với quán tính */
  to(el) {
    const y = clamp(el.getBoundingClientRect().top + scrollY);
    if (!enabled) return el.scrollIntoView({ behavior: 'smooth' });
    target = y; if (!running) { running = true; current = scrollY; requestAnimationFrame(tick); }
  }
};
