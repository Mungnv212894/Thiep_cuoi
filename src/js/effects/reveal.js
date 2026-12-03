/**
 * Hiện dần phần tử khi cuộn tới (thêm class .in).
 * Áp dụng cho [data-reveal], .sprig.draw, .arch, .masonry figure, .tl-item…
 */
const SELECTOR = '[data-reveal], .sprig.draw, .tl-item';
let io;

export function initReveal() {
  io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll(SELECTOR).forEach(el => io.observe(el));
}

/** Gọi cho phần tử tạo động sau khi trang đã khởi tạo */
export function observeReveal(el) {
  if (io) io.observe(el); else el.classList.add('in');
}
