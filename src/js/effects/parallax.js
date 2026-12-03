/** Parallax cho [data-parallax="0.15"] — ảnh nền trôi chậm hơn nội dung. */
export function initParallax({ reducedMotion }) {
  if (reducedMotion) return;
  const items = [...document.querySelectorAll('[data-parallax]')].map(el => ({ el, k: parseFloat(el.dataset.parallax) || 0.15 }));
  if (!items.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    for (const { el, k } of items) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const offset = (r.top + r.height / 2 - vh / 2) * -k;
      el.style.transform = `translate3d(0,${offset.toFixed(1)}px,0)`;
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
}
