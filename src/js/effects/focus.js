/**
 * Căn khung thông minh cho ảnh bị cắt (object-fit: cover) — không bao giờ mất đầu.
 *
 * config.photos.focus khai báo vùng khuôn mặt của từng ảnh (theo % kích thước ảnh):
 *   "04.jpg": [13, 27]        → đỉnh đầu ở 13%, cằm ở 27% chiều cao
 *   "03.jpg": [12, 32, 48]    → thêm số thứ 3: tâm ngang của cặp đôi ở 48% chiều rộng
 *   "05.jpg": 25              → (kiểu cũ) một số = tâm khuôn mặt
 *
 * Với mỗi <img>, code đo khung THẬT đang hiển thị (máy tính, điện thoại, sách, polaroid...)
 * rồi tính object-position sao cho:
 *   - khuôn mặt nằm ở khoảng 2/5 chiều cao khung (bố cục chân dung đẹp mắt),
 *   - luôn chừa khoảng thở phía trên đỉnh đầu,
 *   - khi ảnh phóng to (Ken Burns), tâm phóng là khuôn mặt (transform-origin).
 * Tự tính lại khi ảnh tải xong, khi khung đổi kích thước, và cho cả ảnh tạo sau.
 */
const DEFAULT = [15, 35, 50];
const FACE_AT = 0.4;     // tâm khuôn mặt nằm ở 40% chiều cao khung
const HEADROOM = 0.07;   // chừa ≥7% khung phía trên đỉnh đầu

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const fileOf = src => decodeURIComponent((src || '').split(/[?#\s]/)[0].split('/').pop());

function parse(v) {
  if (v == null) return DEFAULT;
  if (typeof v === 'number') return [v - 9, v + 9, 50];
  return [v[0], v[1], v[2] ?? 50];
}

/**
 * Tính vị trí một chiều.
 * @param w      phần ảnh nhìn thấy (0..1) theo chiều này
 * @param a,b    vùng cần giữ (0..1)
 * @param target vị trí mong muốn của tâm vùng trong khung (0..1)
 * @param pad    khoảng thở phía trước a (theo tỉ lệ khung)
 * @param view   [v0, v1] phần khung thật sự lọt vào mắt (ảnh nền parallax lớn hơn khung)
 * @returns { pos: object-position (0..100), origin: tâm vùng trong khung (0..100) }
 */
function solve(w, a, b, target, pad, view = [0, 1]) {
  if (w >= 0.999) return { pos: 50, origin: ((a + b) / 2) * 100 };
  const c = (a + b) / 2;
  const span = view[1] - view[0];
  let s = c - (view[0] + target * span) * w;                // điểm bắt đầu cửa sổ nhìn
  s = Math.min(s, a - (view[0] + pad * span) * w);          // không cắt đỉnh đầu
  s = clamp(s, 0, 1 - w);
  return { pos: (s / (1 - w)) * 100, origin: clamp((c - s) / w, 0, 1) * 100 };
}

export function initFocus(cfg) {
  const map = cfg.raw.photos?.focus || {};
  const tracked = new WeakSet();

  const ro = new ResizeObserver(entries => entries.forEach(e => fit(e.target)));

  function fit(img) {
    const nw = img.naturalWidth, nh = img.naturalHeight;
    const fw = img.offsetWidth, fh = img.offsetHeight;   // kích thước bố cục, không tính transform
    if (!nw || !nh || !fw || !fh) return;
    if (getComputedStyle(img).objectFit !== 'cover') return;

    const [top, bottom, cx] = parse(map[fileOf(img.currentSrc || img.src)]);
    const scale = Math.max(fw / nw, fh / nh);
    const wy = fh / (nh * scale), wx = fw / (nw * scale);

    // Ảnh nền parallax (.pbg) cao hơn section → chỉ phần giữa là nhìn thấy
    let view = [0, 1];
    const pbg = img.closest('.pbg');
    if (pbg?.parentElement) {
      const extra = (pbg.offsetHeight - pbg.parentElement.offsetHeight) / 2 / pbg.offsetHeight;
      if (extra > 0) view = [extra, 1 - extra];
    }

    const y = solve(wy, top / 100, bottom / 100, FACE_AT, HEADROOM, view);
    const x = solve(wx, cx / 100 - 0.12, cx / 100 + 0.12, 0.5, 0);
    img.style.setProperty('--fx', `${x.pos.toFixed(1)}%`);
    img.style.setProperty('--fy', `${y.pos.toFixed(1)}%`);
    img.style.setProperty('--ox', `${x.origin.toFixed(1)}%`);
    img.style.setProperty('--oy', `${y.origin.toFixed(1)}%`);
  }

  function track(img) {
    if (!/\/(photos|thumbs)\//.test(img.currentSrc || img.src || img.getAttribute('srcset') || '')) {
      if (!img.closest('picture')) return;
    }
    if (!tracked.has(img)) {
      tracked.add(img);
      ro.observe(img);
      img.addEventListener('load', () => fit(img));
    }
    if (img.complete) fit(img);
  }

  document.querySelectorAll('img').forEach(track);
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'attributes') { track(m.target); continue; }
      m.addedNodes.forEach(n => {
        if (n.nodeType !== 1) return;
        if (n.tagName === 'IMG') track(n); else n.querySelectorAll?.('img').forEach(track);
      });
    }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });

  // Section ảnh nền đổi chiều cao (xoay máy, thanh địa chỉ điện thoại) → tính lại
  addEventListener('resize', () => document.querySelectorAll('.pbg img').forEach(fit), { passive: true });
}
